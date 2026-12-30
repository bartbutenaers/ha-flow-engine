// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var i9=Object.defineProperty;var a9=Object.getOwnPropertyDescriptor;var m=(V,H,C,L)=>{for(var e=L>1?void 0:L?a9(H,C):H,r=V.length-1,M;r>=0;r--)(M=V[r])&&(e=(L?M(H,C,e):M(e))||e);return L&&e&&i9(H,C,e),e};var $2=globalThis,D2=$2.ShadowRoot&&($2.ShadyCSS===void 0||$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,b5=Symbol(),d3=new WeakMap,x2=class{constructor(H,C,L){if(this._$cssResult$=!0,L!==b5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(D2&&H===void 0){let L=C!==void 0&&C.length===1;L&&(H=d3.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&d3.set(C,H))}return H}toString(){return this.cssText}},p3=V=>new x2(typeof V=="string"?V:V+"",void 0,b5),w=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((L,e,r)=>L+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+V[r+1],V[0]);return new x2(C,V,b5)},m3=(V,H)=>{if(D2)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let L=document.createElement("style"),e=$2.litNonce;e!==void 0&&L.setAttribute("nonce",e),L.textContent=C.cssText,V.appendChild(L)}},k5=D2?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let L of H.cssRules)C+=L.cssText;return p3(C)})(V):V;var{is:A9,defineProperty:n9,getOwnPropertyDescriptor:d9,getOwnPropertyNames:p9,getOwnPropertySymbols:m9,getPrototypeOf:l9}=Object,N2=globalThis,l3=N2.trustedTypes,s9=l3?l3.emptyScript:"",x9=N2.reactiveElementPolyfillSupport,v2=(V,H)=>V,u2={toAttribute(V,H){switch(H){case Boolean:V=V?s9:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},W2=(V,H)=>!A9(V,H),s3={attribute:!0,type:String,converter:u2,reflect:!1,useDefault:!1,hasChanged:W2};Symbol.metadata??=Symbol("metadata"),N2.litPropertyMetadata??=new WeakMap;var l1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=s3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let L=Symbol(),e=this.getPropertyDescriptor(H,L,C);e!==void 0&&n9(this.prototype,H,e)}}static getPropertyDescriptor(H,C,L){let{get:e,set:r}=d9(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:e,set(M){let t=e?.call(this);r?.call(this,M),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??s3}static _$Ei(){if(this.hasOwnProperty(v2("elementProperties")))return;let H=l9(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(v2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v2("properties"))){let C=this.properties,L=[...p9(C),...m9(C)];for(let e of L)this.createProperty(e,C[e])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[L,e]of C)this.elementProperties.set(L,e)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let e=this._$Eu(C,L);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let e of L)C.unshift(k5(e))}else H!==void 0&&C.push(k5(H));return C}static _$Eu(H,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return m3(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,L){this._$AK(H,L)}_$ET(H,C){let L=this.constructor.elementProperties.get(H),e=this.constructor._$Eu(H,L);if(e!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:u2).toAttribute(C,L.type);this._$Em=H,r==null?this.removeAttribute(e):this.setAttribute(e,r),this._$Em=null}}_$AK(H,C){let L=this.constructor,e=L._$Eh.get(H);if(e!==void 0&&this._$Em!==e){let r=L.getPropertyOptions(e),M=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:u2;this._$Em=e;let t=M.fromAttribute(C,r.type);this[e]=t??this._$Ej?.get(e)??t,this._$Em=null}}requestUpdate(H,C,L,e=!1,r){if(H!==void 0){let M=this.constructor;if(e===!1&&(r=this[H]),L??=M.getPropertyOptions(H),!((L.hasChanged??W2)(r,C)||L.useDefault&&L.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,L))))return;this.C(H,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:L,reflect:e,wrapped:r},M){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),r!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(C=void 0),this._$AL.set(H,C)),e===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,r]of this._$Ep)this[e]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[e,r]of L){let{wrapped:M}=r,t=this[e];M!==!0||this._$AL.has(e)||t===void 0||this.C(e,void 0,r,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};l1.elementStyles=[],l1.shadowRootOptions={mode:"open"},l1[v2("elementProperties")]=new Map,l1[v2("finalized")]=new Map,x9?.({ReactiveElement:l1}),(N2.reactiveElementVersions??=[]).push("2.1.2");var P5=globalThis,x3=V=>V,I2=P5.trustedTypes,v3=I2?I2.createPolicy("lit-html",{createHTML:V=>V}):void 0,B5="$lit$",s1=`lit$${Math.random().toFixed(9).slice(2)}$`,T5="?"+s1,v9=`<${T5}>`,N1=document,Z2=()=>N1.createComment(""),S2=V=>V===null||typeof V!="object"&&typeof V!="function",R5=Array.isArray,f3=V=>R5(V)||typeof V?.[Symbol.iterator]=="function",_5=`[ 	
\f\r]`,c2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,u3=/-->/g,c3=/>/g,$1=RegExp(`>|${_5}(?:([^\\s"'>=/]+)(${_5}*=${_5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Z3=/'/g,S3=/"/g,g3=/^(?:script|style|textarea|title)$/i,F5=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),p=F5(1),e1=F5(2),$6=F5(3),Q=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),h3=new WeakMap,D1=N1.createTreeWalker(N1,129);function O3(V,H){if(!R5(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return v3!==void 0?v3.createHTML(H):H}var y3=(V,H)=>{let C=V.length-1,L=[],e,r=H===2?"<svg>":H===3?"<math>":"",M=c2;for(let t=0;t<C;t++){let o=V[t],a,A,i=-1,n=0;for(;n<o.length&&(M.lastIndex=n,A=M.exec(o),A!==null);)n=M.lastIndex,M===c2?A[1]==="!--"?M=u3:A[1]!==void 0?M=c3:A[2]!==void 0?(g3.test(A[2])&&(e=RegExp("</"+A[2],"g")),M=$1):A[3]!==void 0&&(M=$1):M===$1?A[0]===">"?(M=e??c2,i=-1):A[1]===void 0?i=-2:(i=M.lastIndex-A[2].length,a=A[1],M=A[3]===void 0?$1:A[3]==='"'?S3:Z3):M===S3||M===Z3?M=$1:M===u3||M===c3?M=c2:(M=$1,e=void 0);let d=M===$1&&V[t+1].startsWith("/>")?" ":"";r+=M===c2?o+v9:i>=0?(L.push(a),o.slice(0,i)+B5+o.slice(i)+s1+d):o+s1+(i===-2?t:d)}return[O3(V,r+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},h2=class V{constructor({strings:H,_$litType$:C},L){let e;this.parts=[];let r=0,M=0,t=H.length-1,o=this.parts,[a,A]=y3(H,C);if(this.el=V.createElement(a,L),D1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(e=D1.nextNode())!==null&&o.length<t;){if(e.nodeType===1){if(e.hasAttributes())for(let i of e.getAttributeNames())if(i.endsWith(B5)){let n=A[M++],d=e.getAttribute(i).split(s1),v=/([.?@])?(.*)/.exec(n);o.push({type:1,index:r,name:v[2],strings:d,ctor:v[1]==="."?U2:v[1]==="?"?G2:v[1]==="@"?Q2:I1}),e.removeAttribute(i)}else i.startsWith(s1)&&(o.push({type:6,index:r}),e.removeAttribute(i));if(g3.test(e.tagName)){let i=e.textContent.split(s1),n=i.length-1;if(n>0){e.textContent=I2?I2.emptyScript:"";for(let d=0;d<n;d++)e.append(i[d],Z2()),D1.nextNode(),o.push({type:2,index:++r});e.append(i[n],Z2())}}}else if(e.nodeType===8)if(e.data===T5)o.push({type:2,index:r});else{let i=-1;for(;(i=e.data.indexOf(s1,i+1))!==-1;)o.push({type:7,index:r}),i+=s1.length-1}r++}}static createElement(H,C){let L=N1.createElement("template");return L.innerHTML=H,L}};function W1(V,H,C=V,L){if(H===Q)return H;let e=L!==void 0?C._$Co?.[L]:C._$Cl,r=S2(H)?void 0:H._$litDirective$;return e?.constructor!==r&&(e?._$AO?.(!1),r===void 0?e=void 0:(e=new r(V),e._$AT(V,C,L)),L!==void 0?(C._$Co??=[])[L]=e:C._$Cl=e),e!==void 0&&(H=W1(V,e._$AS(V,H.values),e,L)),H}var z2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:L}=this._$AD,e=(H?.creationScope??N1).importNode(C,!0);D1.currentNode=e;let r=D1.nextNode(),M=0,t=0,o=L[0];for(;o!==void 0;){if(M===o.index){let a;o.type===2?a=new j1(r,r.nextSibling,this,H):o.type===1?a=new o.ctor(r,o.name,o.strings,this,H):o.type===6&&(a=new K2(r,this,H)),this._$AV.push(a),o=L[++t]}M!==o?.index&&(r=D1.nextNode(),M++)}return D1.currentNode=N1,e}p(H){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,C),C+=L.strings.length-2):L._$AI(H[C])),C++}},j1=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,L,e){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=L,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=W1(this,H,C),S2(H)?H===x||H==null||H===""?(this._$AH!==x&&this._$AR(),this._$AH=x):H!==this._$AH&&H!==Q&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):f3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==x&&S2(this._$AH)?this._$AA.nextSibling.data=H:this.T(N1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:L}=H,e=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=h2.createElement(O3(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===e)this._$AH.p(C);else{let r=new z2(e,this),M=r.u(this.options);r.p(C),this.T(M),this._$AH=r}}_$AC(H){let C=h3.get(H.strings);return C===void 0&&h3.set(H.strings,C=new h2(H)),C}k(H){R5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,e=0;for(let r of H)e===C.length?C.push(L=new V(this.O(Z2()),this.O(Z2()),this,this.options)):L=C[e],L._$AI(r),e++;e<C.length&&(this._$AR(L&&L._$AB.nextSibling,e),C.length=e)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let L=x3(H).nextSibling;x3(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},I1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,L,e,r){this.type=1,this._$AH=x,this._$AN=void 0,this.element=H,this.name=C,this._$AM=e,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=x}_$AI(H,C=this,L,e){let r=this.strings,M=!1;if(r===void 0)H=W1(this,H,C,0),M=!S2(H)||H!==this._$AH&&H!==Q,M&&(this._$AH=H);else{let t=H,o,a;for(H=r[0],o=0;o<r.length-1;o++)a=W1(this,t[L+o],C,o),a===Q&&(a=this._$AH[o]),M||=!S2(a)||a!==this._$AH[o],a===x?H=x:H!==x&&(H+=(a??"")+r[o+1]),this._$AH[o]=a}M&&!e&&this.j(H)}j(H){H===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},U2=class extends I1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===x?void 0:H}},G2=class extends I1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==x)}},Q2=class extends I1{constructor(H,C,L,e,r){super(H,C,L,e,r),this.type=5}_$AI(H,C=this){if((H=W1(this,H,C,0)??x)===Q)return;let L=this._$AH,e=H===x&&L!==x||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,r=H!==x&&(L===x||e);e&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},K2=class{constructor(H,C,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){W1(this,H)}},w3={M:B5,P:s1,A:T5,C:1,L:y3,R:z2,D:f3,V:W1,I:j1,H:I1,N:G2,U:Q2,B:U2,F:K2},u9=P5.litHtmlPolyfillSupport;u9?.(h2,j1),(P5.litHtmlVersions??=[]).push("3.3.3");var b3=(V,H,C)=>{let L=C?.renderBefore??H,e=L._$litPart$;if(e===void 0){let r=C?.renderBefore??null;L._$litPart$=e=new j1(H.insertBefore(Z2(),r),r,void 0,C??{})}return e._$AI(V),e};var E5=globalThis,S=class extends l1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=b3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q}};S._$litElement$=!0,S.finalized=!0,E5.litElementHydrateSupport?.({LitElement:S});var c9=E5.litElementPolyfillSupport;c9?.({LitElement:S});(E5.litElementVersions??=[]).push("4.2.2");var g=V=>(H,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(V,H)}):customElements.define(V,H)};var Z9={attribute:!0,type:String,converter:u2,reflect:!1,hasChanged:W2},S9=(V=Z9,H,C)=>{let{kind:L,metadata:e}=C,r=globalThis.litPropertyMetadata.get(e);if(r===void 0&&globalThis.litPropertyMetadata.set(e,r=new Map),L==="setter"&&((V=Object.create(V)).wrapped=!0),r.set(C.name,V),L==="accessor"){let{name:M}=C;return{set(t){let o=H.get.call(this);H.set.call(this,t),this.requestUpdate(M,o,V,!0,t)},init(t){return t!==void 0&&this.C(M,void 0,V,t),t}}}if(L==="setter"){let{name:M}=C;return function(t){let o=this[M];H.call(this,t),this.requestUpdate(M,o,V,!0,t)}}throw Error("Unsupported decorator location: "+L)};function s(V){return(H,C)=>typeof C=="object"?S9(V,H,C):((L,e,r)=>{let M=e.hasOwnProperty(r);return e.constructor.createProperty(r,L),M?Object.getOwnPropertyDescriptor(e,r):void 0})(V,H,C)}function f(V){return s({...V,state:!0,attribute:!1})}var h1=(V,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(V,H,C),C);function r1(V,H){return(C,L,e)=>{let r=M=>M.renderRoot?.querySelector(V)??null;if(H){let{get:M,set:t}=typeof L=="object"?C:e??(()=>{let o=Symbol();return{get(){return this[o]},set(a){this[o]=a}}})();return h1(C,L,{get(){let o=M.call(this);return o===void 0&&(o=r(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return h1(C,L,{get(){return r(this)}})}}var h9;function k3(V){return(H,C)=>h1(H,C,{get(){return(this.renderRoot??(h9??=document.createDocumentFragment())).querySelectorAll(V)}})}var $5={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",open_together:"Open together",tick:"Choose {name} to open together",add_other:"Show together with other flows",together:"Flows together",together_open:"Open {name} on its own",together_remove:"Take {name} off the drawing",together_add:"Add a flow",together_search:"Search by name",together_all:"All flows are on the drawing.",together_nothing:"No flow has this name.",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",between:"between {from} and {to}",outside:"outside {from} to {to}",any_change:"any change",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",cancel:"Cancel",edit_title:"Editing {name}",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",value_entity:"Entity",value_target:"Target",value_to:"To",value_state:"State",value_above:"Above",value_below:"Below",value_at:"At",value_after:"After",value_before:"Before",value_event:"Event",step_event:"Send event",step_scene:"Turn on scene",step_response:"Answer",value_scene:"Scene",value_response:"Answer",value_reason:"Reason",value_for:"for {duration}",value_timeout:"at most {duration}",value_duration:"{duration}",duration:"Duration",timeout:"Timeout",sunrise:"Sunrise",sunset:"Sunset",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose + in the toolbar, and then Trigger.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",disconnect:"Remove the connection to {name}",port_next:"next",redo:"Redo",run_nodes:"Run the action now",run_nodes_done:"Done: {name}",run_nodes_failed:"{name} failed: {error}",select_all:"Select all",selected:"{count} nodes selected",selected_help:"Drag one to move them all. The buttons above the drawing work on all of them.",duplicate:"Duplicate",copy:"Copy",cut:"Cut",paste:"Paste",disconnect_nodes:"Remove all connections",enable:"Enable",disable:"Disable",toggle:"Switch enabled and disabled",align_left:"Align left",align_right:"Align right",align_top:"Align top",align_bottom:"Align bottom",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Snap to grid",grid:"Grid",minimap:"Minimap",minimap_help:"Click or drag to look somewhere else"};var _3={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",open_together:"Samen openen",tick:"Kies {name} om samen te openen",add_other:"Samen met andere flows tonen",together:"Flows samen",together_open:"{name} apart openen",together_remove:"{name} van de tekening halen",together_add:"Flow toevoegen",together_search:"Zoek op naam",together_all:"Alle flows staan op de tekening.",together_nothing:"Geen flow met deze naam.",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",between:"tussen {from} en {to}",outside:"buiten {from} tot {to}",any_change:"elke wijziging",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",cancel:"Annuleren",edit_title:"{name} bewerken",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",value_entity:"Entiteit",value_target:"Doel",value_to:"Naar",value_state:"Toestand",value_above:"Boven",value_below:"Onder",value_at:"Om",value_after:"Na",value_before:"Voor",value_event:"Gebeurtenis",step_event:"Gebeurtenis versturen",step_scene:"Sc\xE8ne activeren",step_response:"Antwoorden",value_scene:"Sc\xE8ne",value_response:"Antwoord",value_reason:"Reden",value_for:"al {duration}",value_timeout:"hoogstens {duration}",value_duration:"{duration}",duration:"Duur",timeout:"Wachttijd",sunrise:"Zonsopgang",sunset:"Zonsondergang",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies + in de werkbalk, en dan Trigger.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder",redo:"Opnieuw",run_nodes:"Actie nu uitvoeren",run_nodes_done:"Uitgevoerd: {name}",run_nodes_failed:"{name} is mislukt: {error}",select_all:"Alles selecteren",selected:"{count} nodes geselecteerd",selected_help:"Versleep er een om ze allemaal te verplaatsen. De knoppen boven de tekening werken op allemaal.",duplicate:"Dupliceren",copy:"Kopi\xEBren",cut:"Knippen",paste:"Plakken",disconnect_nodes:"Alle verbindingen verwijderen",enable:"Inschakelen",disable:"Uitschakelen",toggle:"In- en uitgeschakeld omwisselen",align_left:"Links uitlijnen",align_right:"Rechts uitlijnen",align_top:"Boven uitlijnen",align_bottom:"Onder uitlijnen",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Vastklikken op raster",grid:"Raster",minimap:"Minimap",minimap_help:"Klik of sleep om ergens anders te kijken"};var f9={en:$5,nl:_3};function l(V,H,C={}){return(f9[(V??"en").split("-")[0]]??$5)[H].replace(/\{(\w+)\}/g,(e,r)=>String(C[r]??""))}var k=V=>V==null?[]:Array.isArray(V)?V:[V],O=V=>typeof V=="object"&&V!==null&&!Array.isArray(V);function $(V,H){let C=V??{},{translation_domain:L,translation_key:e}=C;return(L&&e?H.localize?.(`component.${L}.exceptions.${e}.message`,C.translation_placeholders??{}):void 0)||String(C.message??V)}function z(V,H){let C=V.states[String(H)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(H)}function x1(V,H,C){let L=H?V.states[H]:void 0,e=String(C);if(!L)return e;if(typeof C=="string"&&V.formatEntityState)return V.formatEntityState(L,C);let r=L.attributes.unit_of_measurement;return r?`${e} ${String(r)}`:e}function X(V,H,C=!1){let L=new Date(H),e=V.locale?.time_zone==="server"?V.config.time_zone:void 0,r=V.locale?.time_format,M={timeZone:e,hour:"2-digit",minute:"2-digit",second:"2-digit"};(r==="12"||r==="24")&&(M.hourCycle=r==="12"?"h12":"h23");let t=o=>o.toLocaleDateString("en-CA",{timeZone:e});return C&&t(L)!==t(new Date)&&(M.day="numeric",M.month="short"),new Intl.DateTimeFormat(V.language,M).format(L)}function v1(V,H){let C=(o,a)=>new Intl.NumberFormat(V.language,{style:"unit",unit:a,unitDisplay:"short",maximumFractionDigits:o<10&&a==="second"?1:0}).format(o);if(H<60)return C(H,"second");let[L,e,r]=H<3600?["minute","second",60]:["hour","minute",3600],M=Math.floor(H%r/(r/60)),t=C(Math.floor(H/r),L);return M?`${t} ${C(M,e)}`:t}var j2=V=>V.finished?(Date.parse(V.finished)-Date.parse(V.started))/1e3:0;function f1(V){if(typeof V=="number")return V;if(typeof V=="string"){let L=V.split(":").map(Number);if(L.some(Number.isNaN)||L.length>3)return;if(L.length===1)return L[0];let[e=0,r=0,M=0]=L;return e*3600+r*60+M}if(!O(V))return;let H={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[L,e]of Object.entries(V)){let r=Number(e)*(H[L]??NaN);if(Number.isNaN(r))return;C+=r}return C}function f2(V,H,C){let L=[];return H!==void 0&&L.push(l(V.language,"above",{limit:String(H)})),C!==void 0&&L.push(l(V.language,"below",{limit:String(C)})),L.join(` ${l(V.language,"and")} `)}var q2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var P3="M4 22H2V2H4V22M22 7H6V10H22V7M16 14H6V17H16V14Z",B3="M20 2H22V22H20V2M2 10H18V7H2V10M8 17H18V14H8V17Z",T3="M22 22H2V20H22V22M10 2H7V18H10V2M17 8H14V18H17V8Z";var R3="M22 2V4H2V2H22M7 22H10V6H7V22M14 16H17V6H14V16Z";var F3="M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z";var q1="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var E3="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var $3="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z";var D5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",D3="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var N3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var W3="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var g1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var I3="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var z3="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",U3="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",G3="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",Q3="M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z";var Y2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var K3="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var j3="M7,2V13H10V22L17,10H13L17,2H7Z";var q3="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var Y3="M10,4V8H14V4H10M16,4V8H20V4H16M16,10V14H20V10H16M16,16V20H20V16H16M14,20V16H10V20H14M8,20V16H4V20H8M8,14V10H4V14H8M8,8V4H4V8H8M10,14H14V10H10V14M4,2H20A2,2 0 0,1 22,4V20A2,2 0 0,1 20,22H4C2.92,22 2,21.1 2,20V4A2,2 0 0,1 4,2Z";var X3="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var J3="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var C0="M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.43 19.12,14.63 17.79,15L19.25,16.44C20.88,15.61 22,13.95 22,12A5,5 0 0,0 17,7M16,11H13.81L15.81,13H16V11M2,4.27L5.11,7.38C3.29,8.12 2,9.91 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12C3.9,10.41 5.11,9.1 6.66,8.93L8.73,11H8V13H10.73L13,15.27V17H14.73L18.74,21L20,19.74L3.27,3L2,4.27Z";var H0="M3,7V13A9,9 0 0,0 12,22A9,9 0 0,0 21,13V7H17V13A5,5 0 0,1 12,18A5,5 0 0,1 7,13V7M17,5H21V2H17M3,5H7V2H3";var V0="M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z";var L0="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var e0="M19,13H5V11H19V13Z";var X2="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var r0="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var Y1="M8,5.14V19.14L19,12.14L8,5.14Z";var O1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var M0="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var t0="M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z";var o0="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var i0="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var a0="M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z";var J2="M5 3A2 2 0 0 0 3 5H5M7 3V5H9V3M11 3V5H13V3M15 3V5H17V3M19 3V5H21A2 2 0 0 0 19 3M3 7V9H5V7M7 7V11H11V7M13 7V11H17V7M19 7V9H21V7M3 11V13H5V11M19 11V13H21V11M7 13V17H11V13M13 13V17H17V13M3 15V17H5V15M19 15V17H21V15M3 19A2 2 0 0 0 5 21V19M7 19V21H9V19M11 19V21H13V19M15 19V21H17V19M19 19V21A2 2 0 0 0 21 19Z";var N5="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var A0="M18,18H6V6H18V18Z",n0="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var d0="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var p0="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z";var m0="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var l0="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var X1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},y1=V=>(...H)=>({_$litDirective$:V,values:H}),a1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,L){this._$Ct=H,this._$AM=C,this._$Ci=L}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var J=y1(class extends a1{constructor(V){if(super(V),V.type!==X1.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in H)H[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(H)}let C=V.element.classList;for(let L of this.st)L in H||(C.remove(L),this.st.delete(L));for(let L in H){let e=!!H[L];e===this.st.has(L)||this.nt?.has(L)||(e?(C.add(L),this.st.add(L)):(C.remove(L),this.st.delete(L)))}return Q}});var C5=V=>V??x;var y=(V,H)=>p`
  <svg
    class="icon"
    viewBox="0 0 24 24"
    role=${H?"img":"presentation"}
    aria-label=${H??""}
  >
    ${e1`<path d=${V}></path>`}
  </svg>
`,J1={not_started:X2,queued:W3,running:M0,done:D5,yes:D5,no:I3,skipped:X2,stopped:n0,cancelled:X2,error:q2};var B=w`
  :host {
    --ok: var(--success-color, #43a047);
    --bad: var(--error-color, #db4437);
    --busy: var(--primary-color, #03a9f4);
    --quiet: var(--secondary-text-color, #727272);
    --line: var(--divider-color, #e0e0e0);
    --card: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #212121);
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    font-size: 14px;
    line-height: 1.45;
  }
  * {
    box-sizing: border-box;
  }
  .icon {
    width: 24px;
    height: 24px;
    flex: none;
    fill: currentColor;
  }
  button,
  select {
    font: inherit;
    color: inherit;
  }
  button {
    cursor: pointer;
  }
  button:focus-visible,
  select:focus-visible,
  summary:focus-visible,
  a:focus-visible,
  input:focus-visible + .track {
    outline: 2px solid var(--busy);
    outline-offset: 2px;
  }
  .round {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: none;
  }
  .round:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }
  .card {
    background: var(--card);
    border: var(--ha-card-border-width, 1px) solid
      var(--ha-card-border-color, var(--line));
    border-radius: var(--ha-card-border-radius, 12px);
  }
  .switch {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    cursor: pointer;
  }
  .switch input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .track {
    position: relative;
    width: 44px;
    height: 24px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--quiet) 45%, transparent);
    transition: background 0.15s;
  }
  .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.15s;
  }
  input:checked + .track {
    background: var(--busy);
  }
  input:checked + .track::after {
    transform: translateX(20px);
  }
  input:disabled + .track {
    opacity: 0.4;
  }
  .outcome-done,
  .outcome-yes {
    color: var(--ok);
  }
  .outcome-error {
    color: var(--bad);
  }
  .outcome-running,
  .outcome-queued {
    color: var(--busy);
  }
  .outcome-no,
  .outcome-not_started,
  .outcome-skipped,
  .outcome-stopped,
  .outcome-cancelled {
    color: var(--quiet);
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::after {
      transition: none !important;
      animation: none !important;
    }
  }
`,w1=w`
  .main {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 44px;
    border: none;
    border-radius: 22px;
    background: var(--busy);
    color: var(--text-primary-color, #fff);
    font-weight: 500;
  }
  .plain {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: none;
    font-weight: 500;
  }
  .round:disabled {
    opacity: 0.4;
  }
  .main:disabled {
    opacity: 0.4;
    cursor: default;
  }
`,b1=w`
  /* As if the cards are in the page itself, which gives them their place. */
  :host {
    display: contents;
  }
  section {
    flex: none;
    padding: 12px 16px;
  }
  h2 {
    margin: 0 0 4px;
    overflow-wrap: anywhere;
    font-size: 16px;
    font-weight: 500;
  }
  h3 {
    margin: 12px 0 4px;
    font-size: 13px;
    font-weight: 500;
  }
  p {
    margin: 4px 0;
  }
  .hint {
    overflow-wrap: anywhere;
    color: var(--quiet);
  }
  .happened {
    overflow-wrap: anywhere;
    font-size: 16px;
  }
  ul {
    margin: 4px 0;
    padding-left: 18px;
  }
  .start {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
  }
  select {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 8px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--card);
  }
  section > .plain {
    width: 100%;
    margin-top: 8px;
  }
  .plain.remove {
    color: var(--bad);
  }
  section.error {
    color: var(--bad);
    overflow-wrap: anywhere;
  }
  .runs {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 -8px;
  }
  .run {
    display: grid;
    grid-template-columns: auto auto 1fr;
    align-items: center;
    gap: 0 8px;
    min-height: 44px;
    padding: 4px 8px;
    border: none;
    border-radius: 8px;
    background: none;
    text-align: left;
  }
  .run:hover {
    background: color-mix(in srgb, var(--quiet) 10%, transparent);
  }
  .run[aria-pressed="true"] {
    background: color-mix(in srgb, var(--busy) 16%, transparent);
  }
  .run > span:first-child {
    display: grid;
  }
  .when {
    font-variant-numeric: tabular-nums;
  }
  .how {
    color: var(--quiet);
  }
  .error {
    grid-column: 2 / -1;
    overflow-wrap: anywhere;
    color: var(--bad);
  }
  summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    color: var(--busy);
    cursor: pointer;
  }
  pre {
    max-height: 260px;
    margin: 0;
    padding: 8px;
    overflow: auto;
    border-radius: 8px;
    background: color-mix(in srgb, var(--quiet) 10%, transparent);
    font-size: 12px;
  }
`;var H5=(V,H)=>typeof V=="function"?V(H):V;var s0="important",g9=" !"+s0,x0=y1(class extends a1{constructor(V){if(super(V),V.type!==X1.ATTRIBUTE||V.name!=="style"||V.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(V){return Object.keys(V).reduce((H,C)=>{let L=V[C];return L==null?H:H+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(V,[H]){let{style:C}=V.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(H)),this.render(H);for(let L of this.ft)H[L]==null&&(this.ft.delete(L),L.includes("-")?C.removeProperty(L):C[L]=null);for(let L in H){let e=H[L];if(e!=null){this.ft.add(L);let r=typeof e=="string"&&e.endsWith(g9);L.includes("-")||r?C.setProperty(L,r?e.slice(0,-11):e,r?s0:""):C[L]=e}}return Q}});var W5=4,v0=280;function O9(V){if(V.newState!=="open")return;let H=V.currentTarget,C=H.previousElementSibling.getBoundingClientRect(),L=window.innerWidth-v0-W5;H.style.left=`${Math.max(W5,Math.min(C.left,L))}px`,H.style.top=`${C.bottom+W5}px`}function y9(V){V.stopPropagation();let H={ArrowDown:1,ArrowUp:-1}[V.key];if(!H)return;V.preventDefault();let L=[...V.currentTarget.querySelectorAll("button")],e=L.indexOf(V.target);L.at((e+H)%L.length)?.focus()}var u0=(V,H,C)=>p`
  <div
    id=${V}
    class="menu card"
    popover
    role="menu"
    aria-label=${H}
    style="max-width: ${v0}px"
    @beforetoggle=${O9}
    @keydown=${y9}
  >
    ${C.map((L,e)=>p`
        <button role="menuitem" ?autofocus=${!e} @click=${M=>{M.currentTarget.parentElement.hidePopover(),L.run()}}>
          <span style=${x0({color:L.color})}
            >${y(L.icon)}</span
          >
          ${L.label}
        </button>
      `)}
  </div>
`;var w9="input, textarea, select, [contenteditable], [role=dialog], flow-settings, flow-fields, flow-properties, flow-value";function S0(V,H){return[(H?V.metaKey:V.ctrlKey)&&"ctrl",V.shiftKey&&"shift",V.altKey&&"alt",V.key.toLowerCase()].filter(Boolean).join("+")}function h0(V,H,C){return V.flat().find(L=>L.shortcuts?.includes(C)&&!L.hidden?.(H)&&(L.enabled?.(H)??!0))}function f0(V,H){if(V.defaultPrevented)return!1;let C=V.composedPath();return C.some(L=>L instanceof Element&&L.matches(w9))||V.key.toLowerCase()==="c"&&String(getSelection())?!1:C[0]===document.body||C.includes(H)}var c0={ctrl:"key_ctrl",shift:"key_shift",alt:"key_alt",enter:"key_enter",delete:"key_delete"},Z0={arrowleft:"\u2190",arrowright:"\u2192",arrowup:"\u2191",arrowdown:"\u2193"};function g0(V,H,C){let L=e=>e==="ctrl"&&C?"\u2318":Z0[e]?Z0[e]:c0[e]?l(H,c0[e]):e.toUpperCase();return V.split("+").map(L).join("+")}var O0=/Mac|iP/.test(navigator.platform),u1=class extends S{constructor(){super(...arguments);this.language="en";this.groups=[];this.disabled=!1;this._key=C=>{let L=this.getRootNode().host;if(this.disabled||!L||!f0(C,L))return;let e=h0(this.groups,this.context,S0(C,O0));e&&(C.preventDefault(),e.run?.(this.context))}}willUpdate(C){C.has("groups")&&this.setAttribute("role","toolbar")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._key)}render(){return this.groups.map(C=>C.filter(L=>!L.hidden?.(this.context))).filter(C=>C.length).map(C=>p`<div class="group">
            ${C.map(L=>this._button(L))}
          </div>`)}_button(C){let{language:L,context:e}=this,r=l(L,H5(C.label,e)),[M]=C.shortcuts??[],t=M?`${r} (${g0(M,L,O0)})`:r,o=C.count?.(e),a=()=>C.run?.(e),A=C.menu&&`menu-${H5(C.label,e)}`;return p`
      <button
        class=${J({round:!0,danger:!!C.danger})}
        title=${t}
        aria-label=${r}
        aria-pressed=${C5(C.pressed&&(C.pressed(e)?"true":"false"))}
        popovertarget=${C5(A)}
        aria-haspopup=${C5(A&&"menu")}
        ?disabled=${this.disabled||!(C.enabled?.(e)??!0)}
        @click=${a}
      >
        ${y(H5(C.icon,e))}
        ${o?p`<span class="count">${o}</span>`:x}
      </button>
      ${A?u0(A,r,C.menu(e)):x}
    `}};u1.styles=[B,w`
      :host,
      .group {
        display: flex;
        flex: none;
      }
      .group + .group {
        margin-left: 4px;
        padding-left: 4px;
        border-left: 1px solid var(--line);
      }
      /* Buttons for a finger are larger than for a mouse. */
      .round {
        position: relative;
        width: var(--action-size, 44px);
        height: var(--action-size, 44px);
      }
      .round:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .round[aria-pressed="true"] {
        color: var(--busy);
        background: color-mix(in srgb, var(--busy) 16%, transparent);
      }
      .menu {
        /* The browser puts a popover in the middle. See "place" in menu.ts. */
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 4px;
        color: inherit;
        box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px 0 12px;
        border: none;
        border-radius: 8px;
        background: none;
        text-align: left;
      }
      .menu button:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }
      .menu span {
        display: grid;
      }
      .danger:not(:disabled) {
        color: var(--bad);
      }
      .count {
        position: absolute;
        top: 2px;
        right: 2px;
        min-width: 16px;
        padding: 0 4px;
        border-radius: 8px;
        background: var(--busy);
        color: var(--text-primary-color, #fff);
        font-size: 11px;
        line-height: 16px;
      }
    `],m([s()],u1.prototype,"language",2),m([s({attribute:!1})],u1.prototype,"groups",2),m([s({attribute:!1,hasChanged:()=>!0})],u1.prototype,"context",2),m([s({type:Boolean})],u1.prototype,"disabled",2),u1=m([g("flow-actions")],u1);var{I:b9}=w3,y0=V=>V;var w0=()=>document.createComment(""),C2=(V,H,C)=>{let L=V._$AA.parentNode,e=H===void 0?V._$AB:H._$AA;if(C===void 0){let r=L.insertBefore(w0(),e),M=L.insertBefore(w0(),e);C=new b9(r,M,V,V.options)}else{let r=C._$AB.nextSibling,M=C._$AM,t=M!==V;if(t){let o;C._$AQ?.(V),C._$AM=V,C._$AP!==void 0&&(o=V._$AU)!==M._$AU&&C._$AP(o)}if(r!==e||t){let o=C._$AA;for(;o!==r;){let a=y0(o).nextSibling;y0(L).insertBefore(o,e),o=a}}}return C},k1=(V,H,C=V)=>(V._$AI(H,C),V),k9={},V5=(V,H=k9)=>V._$AH=H,b0=V=>V._$AH,L5=V=>{V._$AR(),V._$AA.remove()};var e5=y1(class extends a1{constructor(){super(...arguments),this.key=x}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(V5(V),this.key=H),C}});var k0=(V,H,C)=>{let L=new Map;for(let e=H;e<=C;e++)L.set(V[e],e);return L},_0=y1(class extends a1{constructor(V){if(super(V),V.type!==X1.CHILD)throw Error("repeat() can only be used in text expressions")}dt(V,H,C){let L;C===void 0?C=H:H!==void 0&&(L=H);let e=[],r=[],M=0;for(let t of V)e[M]=L?L(t,M):M,r[M]=C(t,M),M++;return{values:r,keys:e}}render(V,H,C){return this.dt(V,H,C).values}update(V,[H,C,L]){let e=b0(V),{values:r,keys:M}=this.dt(H,C,L);if(!Array.isArray(e))return this.ut=M,r;let t=this.ut??=[],o=[],a,A,i=0,n=e.length-1,d=0,v=r.length-1;for(;i<=n&&d<=v;)if(e[i]===null)i++;else if(e[n]===null)n--;else if(t[i]===M[d])o[d]=k1(e[i],r[d]),i++,d++;else if(t[n]===M[v])o[v]=k1(e[n],r[v]),n--,v--;else if(t[i]===M[v])o[v]=k1(e[i],r[v]),C2(V,o[v+1],e[i]),i++,v--;else if(t[n]===M[d])o[d]=k1(e[n],r[d]),C2(V,e[i],e[n]),n--,d++;else if(a===void 0&&(a=k0(M,d,v),A=k0(t,i,n)),a.has(t[i]))if(a.has(t[n])){let u=A.get(M[d]),F=u!==void 0?e[u]:null;if(F===null){let N=C2(V,e[i]);k1(N,r[d]),o[d]=N}else o[d]=k1(F,r[d]),C2(V,e[i],F),e[u]=null;d++}else L5(e[n]),n--;else L5(e[i]),i++;for(;d<=v;){let u=C2(V,o[v+1]);k1(u,r[d]),o[d++]=u}for(;i<=n;){let u=e[i++];u!==null&&L5(u)}return this.ut=M,V5(V,o),Q}});var r5=(V,H)=>H.reduce((C,L)=>O(C)?C[L]:void 0,V);function P0(V,[H,...C],L){let e=V[H],r=C.length?P0(O(e)?e:{},C,L):L,{[H]:M,...t}=V;return(C.length?!Object.keys(r).length:r===void 0||r===""||r===null)?t:{...V,[H]:r}}var I5=V=>typeof V=="string"&&/\{[{%#]/.test(V);function _(V,H,C){let L=r5(V,H);return{name:H.join("."),value:L,change:e=>P0(V,H,e),...C,...I5(L)&&{selector:{template:{}},shown:"{{ \u2026 }}"}}}function B0(V){let[H,...C]=V;return C.length>1?`${H} +${C.length}`:V.filter(Boolean).join(", ")}function g2(V,H,C){let L=r5(H,C),e=_(H,C,{label:l(V.language,"value_entity"),shown:B0(k(L).map(r=>z(V,r))),selector:{entity:{multiple:!0}}});return{...e,value:k(L),change:r=>e.change(k(r).length>1?r:k(r)[0])}}function M5(V,H){let C=V.devices?.[String(H)];return C?.name_by_user||C?.name||"\u2026"}function H2(V,H,C={}){let L=O(H.target)?H.target:{},e=[...k(L.entity_id).map(M=>z(V,M)),...k(L.device_id).map(M=>M5(V,M)),...k(L.area_id).map(M=>V.areas?.[String(M)]?.name??String(M)),...[...k(L.floor_id),...k(L.label_id)].map(String)],r=typeof H.target=="string";return _(H,["target"],{label:l(V.language,"value_target"),shown:B0(e),selector:{target:C},...!r&&{value:L}})}function A1(V,H,C,L){let e=f1(r5(H,C)),r=e===void 0?"\u2026":v1(V,e);return _(H,C,{label:l(V.language,L==="value_timeout"?"timeout":"duration"),shown:l(V.language,L,{duration:r}),selector:{duration:{}}})}function n1(V){return typeof V=="boolean"?{boolean:{}}:typeof V=="number"?{number:{mode:"box",step:"any"}}:typeof V=="string"?{text:{}}:{object:{}}}function _1(V,H){if(typeof H=="boolean")return l(V.language,H?"yes":"no");let C=k(H);return C.some(L=>typeof L=="object")||!C.length?"\u2026":C.join(", ")}function M1(V){let H=V.replaceAll("_"," ");return H.charAt(0).toUpperCase()+H.slice(1)}var _9=(V,H,{options:C,translation_key:L},e)=>{let r=new Map(k(C).filter(O).map(t=>[t.value,String(t.label)])),M=`component.${e}.selector.${String(L)}.options`;return k(H).map(t=>L&&V.localize?.(`${M}.${String(t)}`)||(r.get(t)??String(t))).join(", ")},P9=(V,H)=>{if(!O(H))return"";let C=e=>{let r=O(H[e])?H[e]:{};if(r.active_choice==="entity"||"entity"in r)return z(V,r.entity);let M=r.unit_of_measurement??"";return`${String(r.number??"\u2026")} ${String(M)}`.trim()},L={from:C("value_min"),to:C("value_max")};switch(H.type){case"above":case"below":return l(V.language,H.type,{limit:C("value")});case"between":case"outside":return l(V.language,H.type,L);default:return l(V.language,"any_change")}},B9=(V,H)=>{let C=typeof H=="string"&&H.startsWith("-"),L=f1(C?H.slice(1):H);return L===void 0?"\u2026":`${C||L<0?"-":""}${v1(V,Math.abs(L))}`},T0={select:_9,numeric_threshold:P9,duration:B9,entity:(V,H)=>k(H).map(C=>z(V,C)).join(", ")};function t5(V,H,C,L){let[e="",r]=Object.entries(H)[0]??[],M=O(r)?r:{};if(Object.hasOwn(T0,e))return T0[e](V,C,M,L);let t=M.unit_of_measurement,o=_1(V,C);return typeof C=="number"&&t?`${o} ${String(t)}`:o}var T9=(V={})=>Object.entries(V).flatMap(([H,C])=>C.fields?Object.entries(C.fields):[[H,C]]);function z5(V,H){let[C="",L=""]=H.split(".",2);return V.localize?.(`component.${C}.services.${L}.name`)||V.services?.[C]?.[L]?.name||void 0}function R0(V,H,C){let[L="",e=""]=C.split(".",2),r=V.services?.[L]?.[e],M=new Map(T9(r?.fields)),t=`component.${L}.services.${e}`,o=O(H.data)?H.data:{},a=Object.keys(o).map(i=>{let n=M.get(i),d=n?.selector??n1(o[i]);return _(H,["data",i],{label:V.localize?.(`${t}.fields.${i}.name`)||n?.name||M1(i),shown:t5(V,d,o[i],L),named:!0,selector:d})}),A="target"in H||!!r?.target;return{lead:z5(V,C)??(A?M1(e):C),values:A?[H2(V,H,r?.target??{}),...a]:a}}var R9=["trigger","platform","condition","device_id","domain","entity_id","type","subtype","metadata","id","alias","enabled"];function V2(V,H,C){let L=`component.${String(C.domain)}.device_automation`,e=String(C.type??""),r=String(C.subtype??""),M=String(C.entity_id),t=V.localize?.(`${L}.${H}_type.${e}`,{entity_name:V.states[M]?z(V,M):M5(V,C.device_id),subtype:V.localize(`${L}.${H}_subtype.${r}`)||M1(r)}),o=[M1(e),M1(r)].filter(Boolean).join(" ");return{lead:t||`${M5(V,C.device_id)}: ${o}`,apart:!0,values:Object.keys(C).filter(a=>!R9.includes(a)).map(a=>a==="for"?A1(V,C,[a],"value_for"):_(C,[a],{label:V.localize?.(`${L}.extra_fields.${a}`)||M1(a),shown:_1(V,C[a]),named:!0,selector:n1(C[a])}))}}function U5(V,H,C,L,e){return{..._(H,[C],{label:l(V.language,L),...e}),change:r=>({...H,[C]:r??""})}}var F0={event:(V,H)=>({lead:l(V.language,"step_event"),apart:!0,values:[U5(V,H,"event","value_event",{shown:String(H.event??""),selector:{text:{}}}),...Object.entries(O(H.event_data)?H.event_data:{}).map(([C,L])=>_(H,["event_data",C],{label:C,shown:_1(V,L),named:!0,selector:n1(L)}))]}),scene:(V,H)=>({lead:l(V.language,"step_scene"),apart:!0,values:[U5(V,H,"scene","value_scene",{shown:H.scene?z(V,H.scene):"",selector:{entity:{domain:"scene"}}})]}),set_conversation_response:(V,H)=>({lead:l(V.language,"step_response"),apart:!0,values:[U5(V,H,"set_conversation_response","value_response",{shown:String(H.set_conversation_response??""),selector:{text:{multiline:!0}}})]}),device_id:(V,H)=>V2(V,"action",H)};function G5(V,H){let C=Object.keys(F0).find(L=>L in H);return C?F0[C](V,H):void 0}var F9=["if","choose","parallel","sequence","triggers"],E9=["alias","enabled"];function O2(V,H){let C=X(V,H.started);return H.outcome==="running"?l(V.language,"busy_since",{time:C}):H.outcome==="stopped"?l(V.language,"timed_out"):l(V.language,"done_at",{time:C})}var y2={type:"action",label:"type_action",icon:Y1,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],runs:!0,editor:"action",refuses:V=>F9.find(H=>H in V),nameOf:V=>["event","scene"].find(H=>H in V),describe(V,H){let C=H.action??H.service;if(typeof C=="string")return[z5(V,C)??C,H2(V,H).shown].filter(Boolean).join(" \xB7 ");let L=G5(V,H);if(L){let e=L.values.map(({shown:r})=>r);return[L.lead,...e].filter(Boolean).join(" \xB7 ")}return Object.keys(H).find(e=>!E9.includes(e))??""},values(V,H){let C=H.action??H.service;return typeof C=="string"&&!I5(C)?R0(V,H,C):G5(V,H)??{values:[]}},explain:(V,H,C)=>O2(V,C)};var E0=()=>!1;function $0(V){E0=V}function T(V,...H){E0()&&console.log(`Flows: ${V}`,...H)}var Q5={triggers:{},conditions:{}},D0=(V,H)=>Object.hasOwn(Q5[V],H)?Q5[V][H]:void 0;function $9(V,H){Object.assign(Q5[V],H)}var N0=({connection:V})=>["triggers","conditions"].map(H=>V.subscribeMessage(C=>$9(H,C),{type:`${H.slice(0,-1)}_platforms/subscribe`}).catch(C=>(T(`no descriptions of ${H}`,C),()=>{})));var D9=["automation_behavior"];function o5(V,H,C,L){let[e="",r="_"]=C.split(".",2),M=`component.${e}.${H}.${r}`,t=D0(H,C),o=O(L.options)?L.options:{},a=A=>{let i=["options",A];if(A==="for")return f1(o[A])===0?[]:[A1(V,L,i,"value_for")];let n=o[A],d=t?.fields?.[A]?.selector??n1(n);return D9.some(v=>v in d)?[]:[_(L,i,{label:V.localize?.(`${M}.fields.${A}.name`)||M1(A),shown:t5(V,d,n,e),named:!("numeric_threshold"in d),selector:d})]};return{lead:V.localize?.(`${M}.name`)||M1(C.replaceAll("."," ")),apart:!0,values:[..."entity_id"in L?[g2(V,L,["entity_id"])]:[],..."target"in L||t?.target?[H2(V,L,t?.target??{})]:[],...Object.keys(o).flatMap(a),..."for"in L?[A1(V,L,["for"],"value_for")]:[]]}}function N9(V,H,C){let L=k(H.entity_id).map(String),e=H.attribute,r=e===void 0?L[0]:void 0,M=k(H[C]);return _(H,[C],{label:l(V.language,`value_${C}`),shown:M.map(t=>x1(V,r,t)).join(", "),selector:{state:{entity_id:L,...e!==void 0&&{attribute:e},multiple:Array.isArray(H[C])}}})}function W0(V,H,C){return typeof H[C]!="number"?[]:[_(H,[C],{label:l(V.language,`value_${C}`),shown:l(V.language,C,{limit:String(H[C])}),selector:{number:{mode:"box",step:"any"}}})]}function K5(V,H,C){let L=H[C];if(typeof L!="string"||!/^\d\d?:\d\d(:\d\d)?$/.test(L))return[];let e=l(V.language,`value_${C}`),r=L.replace(/^(\d\d?:\d\d):00$/,"$1");return[_(H,[C],{label:e,shown:`${e.toLowerCase()} ${r}`,selector:{time:{}}})]}var I0=(V,H,C)=>typeof V[H]=="string"?[_(V,[H],{label:C,shown:V[H],selector:{text:{}}})]:[],z0=(V,H)=>"for"in H?[A1(V,H,["for"],"value_for")]:[],U0=V=>"condition"in V?"condition":"trigger",G0={state:(V,H)=>[g2(V,H,["entity_id"]),N9(V,H,U0(H)==="condition"?"state":"to"),...z0(V,H)],numeric_state:(V,H)=>[g2(V,H,["entity_id"]),...W0(V,H,"above"),...W0(V,H,"below"),...z0(V,H)],time:(V,H)=>[...K5(V,H,"at"),...K5(V,H,"after"),...K5(V,H,"before")],sun:(V,H)=>{let C=H.event;if(typeof C!="string")return[];let L=["sunrise","sunset"].map(e=>({value:e,label:l(V.language,e)}));return[_(H,["event"],{label:l(V.language,"value_event"),shown:L.find(({value:e})=>e===C)?.label??C,selector:{select:{options:L}}})]},event:(V,H)=>I0(H,"event_type",l(V.language,"value_event")),device:(V,H)=>V2(V,U0(H),H),mqtt:(V,H)=>I0(H,"topic","Topic")};function i5(V,H,C,L){if(!Object.hasOwn(G0,C))return o5(V,H,C,L);let e=G0[C](V,L);return Array.isArray(e)?{values:e}:e}var Q0={numeric_state:(V,H,C)=>`${C} ${f2(V,H.above,H.below)}`,device:(V,H)=>{let C="condition"in H?"condition":"trigger",{lead:L,values:e}=V2(V,C,H);return[L,...e.map(({shown:r})=>r)].join(" \xB7 ")},state:(V,H,C)=>{let L=k(H.entity_id)[0],e=k(H.to??H.state);return!e.length||e.some(O)?C:`${C}: ${e.map(r=>x1(V,L,r)).join(", ")}`}},W9=["at","event_type","event","topic","id"];function a5(V,H,C,L){let e=I9(V,L.entity_id);if(Object.hasOwn(Q0,C))return Q0[C](V,L,e);let r=W9.map(o=>L[o]).find(o=>o!=null),M=k(r).filter(o=>!O(o)),t=o5(V,H,C,L);return[t.lead,...t.values.map(({shown:o})=>o),M.join(", ")].filter(Boolean).join(" \xB7 ")}var I9=(V,H)=>k(H).map(C=>z(V,C)).join(", ");var z9=["and","or","not"],j5=V=>V.condition??z9.find(H=>H in V);function U9(V){let H=Object.entries(V.details).filter(([C,L])=>C!==""&&L.result&&"state"in L.result);return H.length===1?H[0][1]:void 0}var K0={type:"condition",label:"type_condition",icon:X3,color:"var(--purple-color, #926bc7)",matches:V=>j5(V)!==void 0||"condition"in V,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(V,H)=>a5(V,"conditions",String(j5(H)),H),values:(V,H)=>i5(V,"conditions",String(j5(H)),H),explain(V,H,C){let L=(i,n={})=>l(V.language,i,n),e=C.outcome==="yes";if(C.error){let i=$(C.error,V);return L("no_error",{error:i})}let r=U9(C)?.result;if(!r)return L(e?"yes_plain":"no_plain");let M=k(H.config.entity_id)[0],t=H.config.attribute===void 0?M:void 0,o=x1(V,t,r.state),a=e?f2(V,H.config.above,H.config.below):f2(V,r.wanted_state_above,r.wanted_state_below);if(a)return e?L("yes_limits",{value:o,limits:a}):L("no_value",{value:o,wanted:a});if(e)return L("yes_value",{value:o});let A=k(H.config.state??r.wanted_state);return!A.length||A.some(O)?L("no_plain"):L("no_value",{value:o,wanted:A.map(i=>x1(V,t,i)).join(", ")})}};var w2=V=>O(V.repeat)?V.repeat:{},j0={type:"repeat",label:"type_repeat",icon:i0,color:"var(--purple-color, #926bc7)",matches:V=>"repeat"in V,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:V=>"while"in w2(V)||"until"in w2(V)?"repeat":void 0,clean(V){if(!O(V.repeat))return V;let{sequence:H,...C}=V.repeat;return{...V,repeat:C}},editor(V){let H=w2(V);return!("for_each"in H)&&typeof H.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:H.count,change:L=>({...V,repeat:L===void 0?null:{count:L}})}]:[{label:"type_repeat",selector:{object:{}},value:H,change:L=>({...V,repeat:L})}]},values(V,H){let{count:C}=w2(H);if(typeof C!="number")return{values:[]};let L=_(H,["repeat","count"],{label:l(V.language,"repeat_times"),shown:l(V.language,"repeat_count",{count:String(C)}),selector:{number:{min:0,mode:"box"}}});return{values:[{...L,change:r=>r===void 0?{...H,repeat:null}:L.change(r)}]}},describe(V,H){let C=w2(H);if("count"in C)return l(V.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let L=k(C.for_each).map(e=>O(e)?"\u2026":String(e)).join(", ");return l(V.language,"repeat_each",{items:L})}return l(V.language,"repeat_endless")},explain(V,H,C){let L=C.details.repeat?.result??{},{index:e,count:r,item:M,finished:t}=L;if(t)return l(V.language,"rounds_done",{count:r??0});if(e===void 0)return"";let a=r!=null?M===void 0?"round_of":"round_item":"round",A=O(M)||Array.isArray(M)?"\u2026":M??"";return l(V.language,a,{index:e,count:r??"",item:A})}};var q0={type:"stop",label:"type_stop",icon:A0,color:"var(--quiet)",matches:V=>"stop"in V,ports:()=>[],editor:"action",describe:(V,H)=>H.stop?String(H.stop):"",values:(V,H)=>({values:[_(H,["stop"],{label:l(V.language,"value_reason"),shown:String(H.stop??""),selector:{text:{}},change:C=>({...H,stop:C??""})})]}),explain:V=>l(V.language,"stopped")};var Y0=V=>String(V.trigger??V.platform),X0={type:"trigger",label:"type_trigger",icon:j3,color:"var(--amber-color, #c77700)",starts:!0,matches:V=>"trigger"in V||"platform"in V,ports:()=>["next"],editor:"trigger",describe:(V,H)=>a5(V,"triggers",Y0(H),H),values:(V,H)=>i5(V,"triggers",Y0(H),H),explain(V,H,C){let L=X(V,C.started),e=C.details.trigger;if(!e||e.platform===null)return l(V.language,"manual",{time:L});let r=e.entity_id,M=e.to_state;return typeof r=="string"&&M!==void 0&&M!==null?l(V.language,"became",{name:z(V,r),state:x1(V,r,M),time:L}):l(V.language,"fired",{time:L})}};var J0={type:"variables",label:"type_variables",icon:l0,color:"var(--quiet)",matches:V=>"variables"in V&&!("action"in V),ports:()=>["next","on_error"],editor:"action",describe:(V,H)=>Object.keys(H.variables??{}).join(", "),values:(V,H)=>({values:Object.entries(O(H.variables)?H.variables:{}).map(([C,L])=>_(H,["variables",C],{label:C,shown:_1(V,L),named:!0,selector:n1(L)}))}),explain:(V,H,C)=>O2(V,C)};var C7={type:"wait_for_all",label:"type_wait_for_all",icon:E3,color:"var(--quiet)",matches:V=>"wait_for_all"in V,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:V=>l(V.language,"merge"),explain:(V,H,C)=>l(V.language,C.outcome==="running"?"paths_waiting":"paths_in")};var H7=["delay","wait_for_trigger","wait_template"],V7={type:"wait",label:"type_action",icon:d0,color:y2.color,matches:V=>H7.some(H=>H in V),ports:V=>"timeout"in V&&!("delay"in V)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:V=>H7.find(H=>H in V),describe(V,H){if(!("delay"in H))return l(V.language,"wait_event");let C=f1(H.delay),L=C===void 0?"\u2026":v1(V,C);return l(V.language,"wait",{duration:L})},values(V,H){if("delay"in H)return{values:[{...A1(V,H,["delay"],"value_duration"),change:r=>({...H,delay:r??0})}]};let C="timeout"in H;return{lead:l(V.language,"wait_event"),values:C?[A1(V,H,["timeout"],"value_timeout")]:[]}},explain(V,H,C){return C.outcome==="no"?l(V.language,"too_late"):C.outcome==="running"?l(V.language,"waiting_since",{time:X(V,C.started)}):C.outcome==="stopped"?O2(V,C):l(V.language,"waited",{duration:v1(V,j2(C))})}};var A5=[X0,K0,q0,j0,C7,J0,V7,y2],G9=new Map(A5.map(V=>[V.type,V])),z1=V=>A5.find(H=>H.matches(V)),b=V=>G9.get(V.type)??y2,L2=V=>b(V).ports(V.config);function q5(V,H){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return b(V).portText?.[H]??C[H]}function Y5(V,H){let C=j2(H);return C<.1?"":v1(V,C)}function C1(V,H){let C=H.config.alias;if(typeof C=="string"&&C)return C;let L=V.replaceAll("_"," ").trim()||V;return L.charAt(0).toUpperCase()+L.slice(1)}var b2=(V,H)=>b(H).describe(V,H.config);function X5(V,H,C){return C.outcome==="error"?l(V.language,"failed",{error:$(C.error??"",V)}):C.outcome==="skipped"?l(V.language,"skipped"):C.outcome==="cancelled"?l(V.language,"interrupted"):b(H).explain?.(V,H,C)??""}function n5(V,H,C,L){let e=k2(L,H);return e?X5(V,C,e):l(V.language,L.visits[H]?"times":"not_reached",{count:L.visits[H]??0})}function k2(V,H){return V.steps.findLast(C=>C.node===H)}var Q9=["next","then","else","on_error"];function L7(V){let H=[];for(let[C,L]of Object.entries(V))for(let e of Q9)for(let r of L.links[e]??[])V[r]&&H.push({from:C,port:e,to:r,back:!1,via:[]});return H}function d5(V,H){let C=new Map;for(let t of H)C.set(t.from,[...C.get(t.from)??[],t]);let L=new Map,e=[],r=Object.keys(V),M=[...r.filter(t=>b(V[t]).starts),...r.filter(t=>!H.some(o=>o.to===t)),...r];for(let t of M){if(L.has(t))continue;L.set(t,"open"),e.push(t);let o=[{id:t,index:0}];for(;o.length;){let a=o[o.length-1],A=C.get(a.id)?.[a.index++];A?L.get(A.to)==="open"?A.back=!0:L.has(A.to)||(L.set(A.to,"open"),e.push(A.to),o.push({id:A.to,index:0})):(L.set(a.id,"closed"),o.pop())}}return e}function e7(V,H){let C=new Map(V.map(e=>[e,0])),L=H.filter(e=>!e.back);for(let e=!0;e;){e=!1;for(let{from:r,to:M}of L){let t=C.get(r)+1;C.get(M)<t&&(C.set(M,t),e=!0)}}return C}var p5={next:0,then:-.25,else:.25,on_error:.5};var K9=12,j9=8,M7=V=>V.reduce((H,C)=>H+C,0)/V.length;function r7(V,H,C){let L=-1/0,e=V.map((M,t)=>{let o=Math.max(H[t],L+M.size/2);return L=o+M.size/2+C,o}),r=M7(e.map((M,t)=>H[t]-M));V.forEach((M,t)=>{M.cross=e[t]+r})}function t7(V,H,C,L){let e=d5(V,H),r=e7(e,H),M=new Map,t=[],o=(n,d,v)=>{let u={id:n,layer:d,cross:0,size:v};M.set(n,u),(t[d]??=[]).push(u)};for(let n of e)o(n,r.get(n),C);let a=[];H.forEach((n,d)=>{if(n.back)return;let v=n.from,u=Math.sign(p5[n.port])*(n.port==="on_error"?2:1);for(let F=r.get(n.from)+1;F<r.get(n.to);F++){let N=`#${d}.${F}`;o(N,F,K9),n.via.push(N),a.push([v,N,u]),v=N}a.push([v,n.to,u])});let A=new Map,i=new Map;for(let[n,d,v]of a)i.set(n,[...i.get(n)??[],[d,v]]),A.set(d,[...A.get(d)??[],[n,v]]);for(let n of t)r7(n,n.map((d,v)=>v),L);for(let n=0;n<j9;n++){let d=n%2===0,v=d?A:i;for(let u of d?t:[...t].reverse()){let F=W=>{let q=v.get(W.id);return q?M7(q.map(([V1,L1])=>M.get(V1).cross+(d?1:-1)*L1*(C/2))):W.cross},N=new Map(u.map(W=>[W,F(W)]));u.sort((W,q)=>N.get(W)-N.get(q)),r7(u,u.map(W=>N.get(W)),L)}}return M}var _2=(V,H=20)=>Math.round(V/H)*H;var J5=14,q9=12,P2=(V,[H,C],L)=>[V==="on_error"?H:H+L.main/2,C+p5[V]*L.cross];function i7(V,H,C){let L=new Map,e=new Map;for(let r of V)e.set(r.to,[...e.get(r.to)??[],r]);for(let[r,M]of e){let[t,o]=H.get(r),a=C.cross/2-q9,A=M.map(n=>{let d=P2(n.port,H.get(n.from),C),v=d[0]<t-C.main/2,u=v&&n.port!=="on_error"&&Math.abs(d[1]-o)<=a;return{edge:n,straight:u,at:v?d[1]-o:1/0}});A.sort((n,d)=>n.at-d.at);let i=Y9(A,a);A.forEach(({edge:n},d)=>{L.set(n,o+i[d])})}return L}function Y9(V,H){let C=V.length,L=V.findIndex(({straight:M})=>M);if(L<0)return o7(C,H);let e=V.map(()=>0);e[L]=V[L].at;for(let M=L+1;M<C;M++){let t=e[M-1]+J5,{straight:o,at:a}=V[M];e[M]=o?Math.max(t,a):t}for(let M=L-1;M>=0;M--)e[M]=e[M+1]-J5;return e[0]>=-H&&e[C-1]<=H?e:o7(C,H)}function o7(V,H){let C=V>1?Math.min(J5,2*H/(V-1)):0;return Array.from({length:V},(L,e)=>(e-(V-1)/2)*C)}var c1={node:5e3,edge:400,label:150,outside:.6,same:800,close:80},r2=class{constructor(H,C,L,e){let[r,M]=[C.main/2,C.cross/2],t=e.map(([i])=>i),o=e.map(([,i])=>i);for(let[i,n]of H)for(let d=0;d<3;d++){let v=r+18+d*14;t.push(i-v,i+v);let u=M+12+d*14;o.push(n-u,n+u)}this.mains=a7(t),this.crosses=a7(o),this.width=this.mains.length;let a=this.width*this.crosses.length;this.along=new Float64Array(a),this.across=new Float64Array(a),this.alongBy=new Int16Array(a),this.acrossBy=new Int16Array(a),this.best=new Float64Array(a*4).fill(1/0),this.from=new Int32Array(a*4);let A=H.map(([,i])=>i);this._addLengths(Math.min(...A),Math.max(...A));for(let[i,n]of H){let d=[i-r-18+2,i+r+18-2,n-M-12+2,n+M+12-2];this._charge(d,c1.edge,c1.edge);let v=[i-r,i+r,n-M,n+M];this._charge(v,c1.node,c1.node)}for(let i of L)this._charge(i,c1.label,c1.label);this._empty={along:this.along.slice(),across:this.across.slice()}}index([H,C]){return e2(this.crosses,C-.01)*this.width+e2(this.mains,H-.01)}spot(H){let C=H%this.width;return[this.mains[C],this.crosses[(H-C)/this.width]]}clear(){this.along.set(this._empty.along),this.across.set(this._empty.across),this.alongBy.fill(0),this.acrossBy.fill(0)}take(H,C){for(let L=1;L<H.length;L++){let e=Math.min(H[L-1],H[L]),r=Math.abs(H[L]-H[L-1])===1,M=r?this.alongBy:this.acrossBy,t=r?this.along:this.across,o=M[e];M[e]=o===0||o===C?C:-1;let a=r?this.crosses:this.mains,A=r?this.width:1,i=r?Math.floor(e/this.width):e%this.width;for(let n of[-1,1])for(let d=i+n;Math.abs((a[d]??1/0)-a[i])<8;d+=n)t[e+(d-i)*A]+=c1.close}}static shared(H,C){return H===0||H===C?0:c1.same}_addLengths(H,C){let{mains:L,crosses:e,width:r}=this;for(let M=0;M<e.length;M++){let o=e[M]<H||e[M]>C?1+c1.outside:1;for(let a=0;a<r;a++){let A=M*r+a;this.along[A]=((L[a+1]??1/0)-L[a])*o,this.across[A]=(e[M+1]??1/0)-e[M]}}}_charge([H,C,L,e],r,M){let{mains:t,crosses:o,width:a}=this,[A,i]=[e2(t,H),e2(t,C)],[n,d]=[e2(o,L),e2(o,e)];for(let v=n;v<d;v++)for(let u=Math.max(0,A-1);u<i;u++)this.along[v*a+u]+=r;for(let v=Math.max(0,n-1);v<d;v++)for(let u=A;u<i;u++)this.across[v*a+u]+=M}};function a7(V){return V.sort((H,C)=>H-C),V.filter((H,C)=>!C||H-V[C-1]>.01)}function e2(V,H){let[C,L]=[0,V.length];for(;C<L;){let e=Math.floor((C+L)/2);V[e]<H?C=e+1:L=e}return C}var B2={corner:60,crossing:90,touch:400},X9=1.2,U1=0,H3=1;function A7(V,H,C,L,e){let{width:r,mains:M,crosses:t,along:o,across:a,alongBy:A,acrossBy:i}=V,{best:n,from:d}=V,v=[1,r,-1,-r],u=[H*4+C],[F,N]=[L%r,Math.floor(L/r)],W=Z=>Math.abs(M[Z%r]-M[F])+Math.abs(t[Math.floor(Z/r)]-t[N]),q=new C3,V1=H*4+C;n[V1]=0,d[V1]=-1,q.push(V1,0);let L1=Z=>Z!==0&&Z!==e,m2=(Z,E,I)=>{let m1=Z%r?A[Z-1]:0,Y=Z>=r?i[Z-r]:0,l2=Number(L1(m1))+Number(L1(A[Z])),S1=Number(L1(Y))+Number(L1(i[Z]));if(!l2&&!S1)return 0;if(E!==I)return B2.touch;let s2=I%2===U1?S1:l2;return s2===2?B2.crossing:s2?B2.touch:0},c=(Z,E,I,m1)=>{E>=n[Z]-.001||(n[Z]===1/0&&u.push(Z),n[Z]=E,d[Z]=I,q.push(Z,E+m1*X9))},h={points:[H,L],cost:1/0};for(let Z=q.pop();Z!==void 0;Z=q.pop()){let E=Math.floor(Z/4),I=Z%4;if(E===L&&I===U1){h={points:J9(Z,d),cost:n[Z]};break}let m1=n[Z];for(let Y=0;Y<4;Y++){if((Y+2)%4===I)continue;let l2=E%r;if(Y===0&&l2===r-1||Y===2&&!l2)continue;let S1=E+v[Y];if(S1<0||S1>=o.length)continue;let s2=Math.min(E,S1),n3=Y%2===U1,o9=m1+(n3?o:a)[s2]+r2.shared((n3?A:i)[s2],e)+(I===Y?0:B2.corner)+m2(E,I,Y);c(S1*4+Y,o9,Z,W(S1))}E===L&&I%2===H3&&c(L*4+U1,m1+B2.corner+m2(L,I,U1),Z,0)}for(let Z of u)n[Z]=1/0;return h}function J9(V,H){let C=[];for(let L=V;L>=0;L=H[L]){let e=Math.floor(L/4);C.at(-1)!==e&&C.push(e)}return C.reverse()}var C3=class{constructor(){this._states=[];this._costs=[]}push(H,C){let[L,e]=[this._states,this._costs],r=L.length;for(;r;){let M=Math.floor((r-1)/2);if(e[M]<=C)break;L[r]=L[M],e[r]=e[M],r=M}L[r]=H,e[r]=C}pop(){let[H,C]=[this._states,this._costs],L=H[0],e=H.pop(),r=C.pop();if(e===void 0||r===void 0||!H.length)return L;let M=0;for(;;){let t=M*2+1;if(t>=H.length||(t+1<H.length&&C[t+1]<C[t]&&t++,C[t]>=r))break;H[M]=H[t],C[M]=C[t],M=t}return H[M]=e,C[M]=r,L}};var C6=2,H6=80;function n7(V,H,C,L){let e=i7(V,H,C),r=new Map,M=V.map(A=>{let i=P2(A.port,H.get(A.from),C),n=[H.get(A.to)[0]-C.main/2,e.get(A)],d=A.port==="on_error",v=`${A.from} ${A.port}`;return r.has(v)||r.set(v,r.size+1),{edge:A,start:i,end:n,out:d?[i[0],i[1]+18]:[i[0]+18,i[1]],into:[n[0]-18,n[1]],direction:d?H3:U1,by:r.get(v),order:Math.abs(n[0]-i[0])+Math.abs(n[1]-i[1])*2+(A.back||n[0]<i[0]?1e6:0)}}),t=new r2([...H.values()],C,L,M.flatMap(({out:A,into:i})=>[A,i])),o=new Map,a=({out:A,into:i,direction:n,by:d})=>A7(t,t.index(A),n,t.index(i),d);for(let A of[...M].sort((i,n)=>i.order-n.order)){let i=a(A);o.set(A.edge,i),t.take(i.points,A.by)}for(let A=0;A<C6&&M.length<=H6;A++)for(let i of M){t.clear();for(let n of M)n!==i&&t.take(o.get(n.edge).points,n.by);o.set(i.edge,a(i))}return M.map(({edge:A,start:i,end:n,by:d})=>{let v=o.get(A).points.map(u=>t.spot(u));return{edge:A,by:d,corners:V6([i,...v,n])}})}var V6=V=>V.filter((H,C)=>{let[L,e]=[V[C-1],V[C+1]];return!L||!e?!0:!(m5(L[0],H[0])&&m5(H[0],e[0])||m5(L[1],H[1])&&m5(H[1],e[1]))}),m5=(V,H)=>Math.abs(V-H)<.01;function m7(V,H){let{points:C}=V,L=C.length-1,e=C.slice(1).map((M,t)=>{let o=C[t];return{from:o,to:M,over:o.y===M.y?L6(V,o,M,H):[]}}),r=`M ${G1(C[0])}`;return e.forEach(({from:M,to:t,over:o},a)=>{let A=t.x>M.x?5:-5;for(let d of o)r+=` L ${G1({x:d-A,y:t.y})}`,r+=` A 5 5 0 0 ${A>0?1:0} ${G1({x:d+A,y:t.y})}`;let i=e[a+1];if(!i){r+=` L ${G1(C[L])}`;return}let n=Math.min(8,L3(M,t)/2,L3(t,i.to)/2,...o.map(d=>Math.abs(t.x-d)-5),...i.over.map(d=>Math.abs(t.x-d)-5));r+=` L ${G1(d7(t,M,n))}`,r+=` Q ${G1(t)} ${G1(d7(t,i.to,n))}`}),r}function L6(V,H,C,L){let e=C.x>H.x,[r,M]=e?[H.x,C.x]:[C.x,H.x],t=new Set;for(let{points:a,by:A}of L)if(A!==V.by)for(let i=1;i<a.length;i++){let[n,d]=[a[i-1],a[i]],v=n.x===d.x,u=n.x<r+5+1||n.x>M-5-1;!v||u||Math.min(n.y,d.y)<H.y&&Math.max(n.y,d.y)>H.y&&t.add(n.x)}let o=-1/0;return[...t].sort((a,A)=>e?a-A:A-a).filter(a=>Math.abs(a-o)<10?!1:(o=a,!0))}var L3=(V,H)=>Math.abs(V.x-H.x)+Math.abs(V.y-H.y);function d7(V,H,C){let L=C/(L3(V,H)||1);return{x:V.x+(H.x-V.x)*L,y:V.y+(H.y-V.y)*L}}var p7=V=>Math.round(V*10)/10,G1=({x:V,y:H})=>`${p7(V)} ${p7(H)}`;var e6=110,l5={width:48,short:36,height:18},l7={right:76,down:72};function r6(V,H){let C=new Map;for(let L of Object.keys(V)){let e=H?.[L];if(!Array.isArray(e)||!e.slice(0,2).every(Number.isFinite)||e.length<2)return;C.set(L,{x:e[0],y:e[1]})}return C}function M6(V,H,C,L,e){let r=new Map;if(L){d5(V,H);for(let[M,{x:t,y:o}]of L)r.set(M,[t+C.main/2,o+C.cross/2])}else{let M=t7(V,H,C.cross,e),t=Math.min(...Object.keys(V).map(o=>M.get(o).cross));for(let{id:o,layer:a,cross:A}of M.values())r.set(o,[a*(C.main+e6)+C.main/2,_2(A-t)+C.cross/2])}return r}var t6=({x:V,y:H},C)=>C?{x:V+6,y:H+12}:{x:V+12,y:H-l5.height-2};function T2(V,H,C=!1,L=null,e={x:0,y:0}){let r=Object.keys(V);if(!r.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}};let M=([c,h])=>C?{x:h,y:c}:{x:c,y:h},t=C?{main:H.height,cross:H.width}:{main:H.width,cross:H.height},o=L7(V),a=C?void 0:r6(V,L),A=M6(V,o,t,a,C?l7.down:l7.right),i=new Map(r.map(c=>[c,A.get(c)])),n=new Set(o.map(({from:c,port:h})=>`${c} ${h}`)),d=r.flatMap(c=>L2(V[c]).map(h=>{let Z=M(P2(h,i.get(c),t)),E=t6(Z,C!==(h==="on_error"));return{from:c,port:h,at:Z,label:E}})),v=d.filter(({from:c,port:h})=>h!=="next"&&n.has(`${c} ${h}`)).map(({port:c,label:{x:h,y:Z}})=>{let E=c==="on_error"?l5.short:l5.width,[I,m1]=[h+E,Z+l5.height];return C?[Z,m1,h,I]:[h,I,Z,m1]}),u=n7(o,i,t,v).map(({corners:c,by:h})=>({by:h,points:c.map(M)})),F=[...i].map(([c,h])=>{let{x:Z,y:E}=M(h);return[c,{x:Z-H.width/2,y:E-H.height/2}]}),N=[...u.flatMap(({points:c})=>c),...F.flatMap(([,{x:c,y:h}])=>[{x:c,y:h},{x:c+H.width,y:h+H.height}])],[W,q]=[N.map(({x:c})=>c),N.map(({y:c})=>c)],V1={x:e.x-Math.min(...W),y:e.y-Math.min(...q)},L1=({x:c,y:h})=>({x:c+V1.x,y:h+V1.y}),m2=u.map(({by:c,points:h})=>({by:c,points:h.map(L1)}));return{width:Math.max(...W)+V1.x,height:Math.max(...q)+V1.y,nodes:new Map(F.map(([c,h])=>[c,L1(h)])),links:o.map(({from:c,port:h,to:Z},E)=>({from:c,port:h,to:Z,path:m7(m2[E],m2)})),exits:d.map(c=>({...c,at:L1(c.at),label:L1(c.label)})),origin:V1}}var s7="flow-panel-";function e3(V,H=[]){try{let C=localStorage.getItem(s7+V),L=C===null?H:JSON.parse(C);return Array.isArray(L)?L.map(String):H}catch{return H}}function r3(V,H){try{localStorage.setItem(s7+V,JSON.stringify(H))}catch{}}var o6=14;function i6(V){let H=20*V;for(;H<o6;)H*=2;return H}var x7={name:"grid",label:"grid",icon:Y3,behind:!0,wide:!0,render:({drawing:{origin:V},view:{x:H,y:C,zoom:L}})=>{let e=i6(L),r=(M,t)=>M+t*L-e/2;return p`
      <div
        class="grid"
        style="background-size:${e}px ${e}px;
        background-position:${r(H,V.x)}px ${r(C,V.y)}px"
      ></div>
    `}};var D={width:230,height:84},Q1=24,v7=.1,a6=2,u7=(V,H,C)=>Math.min(C,Math.max(H,V));function c7(V,H,C,L,e){let{width:r,height:M}=V,t=Math.min((r-2*Q1)/H.width,(M-2*Q1)/H.height),o=u7(t,e?v7:.85,1),a=(A,i,n,d,v)=>i*o<=A-2*Q1?(A-i*o)/2:n?Q1:A/2-(d+v)*o;return{x:a(r,H.width,!L,C.x,D.width/2),y:a(M,H.height,L,C.y,D.height/2),zoom:o}}function Z7({x:V,y:H,zoom:C},L,{x:e,y:r}){let M=u7(C*L,v7,a6),t=M/C;return{x:e-(e-V)*t,y:r-(r-H)*t,zoom:M}}var S7=({x:V,y:H,zoom:C},{width:L,height:e})=>({x:(L/2-V)/C,y:(e/2-H)/C}),h7=({zoom:V},{x:H,y:C},{width:L,height:e})=>({x:L/2-H*V,y:e/2-C*V,zoom:V});function f7({x:V,y:H,zoom:C},L,e){let r=(M,t,o)=>M<Q1?Q1-M:Math.min(0,o-Q1-M-t*C);return{x:r(V+L.x*C,D.width,e.width),y:r(H+L.y*C,D.height,e.height)}}var s5=40,U=class extends S{constructor(){super(...arguments);this.language="en";this.nodes={};this.selected=[];this.narrow=!1}_at(C){let L=this._svg.getScreenCTM().inverse(),{x:e,y:r}=new DOMPoint(C.clientX,C.clientY).matrixTransform(L);return{x:e,y:r}}_down(C){if(C.pointerType==="mouse"&&C.button!==0)return;this._svg.setPointerCapture(C.pointerId);let L=this._at(C),e=S7(this.view,this.size),r=C.target instanceof Element&&C.target.matches(".frame");this._grip=r?{x:e.x-L.x,y:e.y-L.y}:{x:0,y:0},this._drag(C)}_drag(C){if(!this._grip)return;let{x:L,y:e}=this._at(C),r={x:L+this._grip.x,y:e+this._grip.y};this.dispatchEvent(new CustomEvent("center",{detail:r}))}_up(){this._grip=void 0}render(){let{drawing:C,view:L,size:e}=this;if(!C.width)return x;let r=[-s5,-s5,C.width+2*s5,C.height+2*s5];return p`
      <div
        class="card"
        title=${l(this.language,"minimap_help")}
        aria-hidden="true"
      >
        <svg
          viewBox=${r.join(" ")}
          @pointerdown=${this._down}
          @pointermove=${this._drag}
          @pointerup=${this._up}
          @pointercancel=${this._up}
        >
          ${C.links.map(({path:M})=>e1`<path d=${M}></path>`)}
          ${[...C.nodes].map(([M,t])=>this._node(M,t))}
          <rect
            class="frame"
            x=${-L.x/L.zoom}
            y=${-L.y/L.zoom}
            width=${e.width/L.zoom}
            height=${e.height/L.zoom}
          ></rect>
        </svg>
      </div>
    `}_node(C,{x:L,y:e}){let r=this.nodes[C];if(!r)return x;let{run:M}=this,t={node:!0,selected:this.selected.includes(C),quiet:M?!M.visits[C]:!r.enabled,failed:!!M&&k2(M,C)?.outcome==="error"};return e1`
      <rect class=${J(t)} style="--tint:${b(r).color}"
        x=${L} y=${e} width=${D.width} height=${D.height} rx="12"></rect>`}};U.styles=[B,w`
      :host {
        position: absolute;
        bottom: 12px;
        left: 12px;
      }
      .card {
        overflow: hidden;
        line-height: 0;
      }
      svg {
        width: 200px;
        height: 120px;
        cursor: pointer;
        touch-action: none;
      }
      /* The zoom buttons need the rest. */
      :host([narrow]) svg {
        width: 130px;
        height: 100px;
      }
      path {
        fill: none;
        stroke: var(--quiet);
        stroke-width: 1;
        opacity: 0.5;
        vector-effect: non-scaling-stroke;
        pointer-events: none;
      }
      .node {
        fill: var(--tint);
        pointer-events: none;
      }
      .quiet {
        opacity: 0.35;
      }
      .failed {
        fill: var(--bad);
      }
      .selected {
        stroke: var(--primary-text-color, #212121);
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
      }
      .frame {
        fill: color-mix(in srgb, var(--busy) 12%, transparent);
        stroke: var(--busy);
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
        cursor: grab;
      }
      .frame:active {
        cursor: grabbing;
      }
    `],m([s()],U.prototype,"language",2),m([s({attribute:!1})],U.prototype,"nodes",2),m([s({attribute:!1})],U.prototype,"run",2),m([s({attribute:!1})],U.prototype,"selected",2),m([s({type:Boolean,reflect:!0})],U.prototype,"narrow",2),m([s({attribute:!1})],U.prototype,"drawing",2),m([s({attribute:!1})],U.prototype,"view",2),m([s({attribute:!1})],U.prototype,"size",2),m([r1("svg")],U.prototype,"_svg",2),U=m([g("flow-minimap")],U);var g7={name:"minimap",label:"minimap",icon:V0,render:({hass:V,flow:H,run:C,selected:L,narrow:e,drawing:r,view:M,size:t,centerOn:o})=>{let a=A=>o(A.detail);return p`
      <flow-minimap
        .language=${V.language}
        .nodes=${H.nodes}
        .run=${C}
        .selected=${L}
        .narrow=${e}
        .drawing=${r}
        .view=${M}
        .size=${t}
        @center=${a}
      ></flow-minimap>
    `}};var x5=[x7,g7];var O7=({name:V,label:H,icon:C,wide:L})=>({label:H,icon:C,hidden:e=>!!L&&e.narrow,pressed:e=>e.shown.includes(V),run:e=>e.toggle(V)});var y7={label:"snap",icon:H0,pressed:V=>V.snapping,hidden:V=>V.narrow||!V.editing,run:V=>V.toggleSnap()};var w7={label:"zoom_fit",icon:K3,run:V=>V.fitAll()};var b7={label:"zoom_in",icon:O1,run:V=>V.zoomMiddle(1.25)};var k7={label:"zoom_out",icon:e0,run:V=>V.zoomMiddle(.8)};var _7=[[b7,k7,w7],[y7,...x5.map(O7)]];var P7=V=>H=>{H.stopPropagation(),V()},B7=({from:V,port:H,at:C},L,e,r)=>p`
  <button
    class=${J({dot:!0,failed:H==="on_error",active:e})}
    data-from=${V}
    data-port=${H}
    style="left:${C.x}px;top:${C.y}px"
    title=${L}
    aria-label=${L}
    @click=${P7(r)}
  ></button>
`,T7=({x:V,y:H},C,L)=>p`
  <button
    class="remove round card"
    style="left:${V}px;top:${H}px"
    title=${C}
    aria-label=${C}
    @click=${P7(L)}
  >
    ${y(g1)}
  </button>
`;var M2=8,P1=class extends S{constructor(){super(...arguments);this._resize=new ResizeObserver(()=>this.place());this._toggled=C=>{C.target===this&&C.newState==="closed"&&this.dispatchEvent(new CustomEvent("closed"))}}connectedCallback(){super.connectedCallback(),this.popover="auto",this.setAttribute("role","dialog"),this.addEventListener("toggle",this._toggled),this._resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("toggle",this._toggled),this._resize.disconnect()}firstUpdated(){this.showPopover(),this.place()}updated(){this.setAttribute("aria-label",this.value.label)}place(){if(!this.anchor.isConnected)return;let C=this.anchor.getBoundingClientRect(),{offsetWidth:L,offsetHeight:e}=this,r=C.bottom+M2,M=r+e+M2<=window.innerHeight,t=Math.min(C.left,window.innerWidth-L-M2);this.style.left=`${Math.max(M2,t)}px`,this.style.top=`${Math.max(M2,M?r:C.top-M2-e)}px`}_changed(C){C.stopPropagation();let L=this.value.change(C.detail.value);this.dispatchEvent(new CustomEvent("changed",{detail:L}))}render(){let{label:C,selector:L,value:e}=this.value;return p`
      <ha-selector
        .hass=${this.hass}
        .label=${C}
        .selector=${L}
        .value=${e}
        .required=${!1}
        @value-changed=${this._changed}
      ></ha-selector>
    `}};P1.styles=[B,w`
      :host {
        position: fixed;
        inset: auto;
        box-sizing: border-box;
        width: 360px;
        max-width: calc(100vw - 16px);
        max-height: calc(100vh - 16px);
        margin: 0;
        padding: 16px;
        overflow: auto;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: var(--card);
        box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
      }
    `],m([s({attribute:!1})],P1.prototype,"hass",2),m([s({attribute:!1})],P1.prototype,"value",2),m([s({attribute:!1})],P1.prototype,"anchor",2),P1=m([g("flow-value")],P1);var d1=V=>({x:V.clientX,y:V.clientY});var R7=(V,H)=>{let C=H.target instanceof Element&&H.target.closest(".dot");if(!C)return;let{from:L,port:e}=C.dataset;return V.from=V.drawing.exits.find(M=>M.from===L&&M.port===e),V.pointer=void 0,{move(M){V.pointer=V.inside(M)},end(M){V.pointer&&V.connect(M&&V.nodeUnder(M))},stop:()=>{V.from=V.pointer=void 0}}};var F7=(V,H)=>{let C=V.nodeAt(H.target);if(!V.editing||V.narrow||V.from||!C)return;let L=d1(H),e=V.selected.includes(C)?V.selected:[C],r=t=>{let{nodes:o,origin:a}=V.drawing,{x:A,y:i}=o.get(t);return{x:A-a.x,y:i-a.y}},M=new Map(e.map(t=>[t,r(t)]));return{move(t){let{zoom:o}=V.view,{x:a,y:A}=M.get(C),i=V.snapping?20:1,n={x:_2(a+(t.x-L.x)/o,i)-a,y:_2(A+(t.y-L.y)/o,i)-A},d=r(C);if(d.x===a+n.x&&d.y===A+n.y)return;let v=e.map(u=>{let F=M.get(u);return[u,[F.x+n.x,F.y+n.y]]});V.tell("nodes-moved",Object.fromEntries(v))}}};var v5=V=>({move:(H,C)=>V.pan(H.x-C.x,H.y-C.y)});var E7=(V,H)=>{if(!V.editing||!H.shiftKey||V.nodeAt(H.target))return;let C=V.inside(d1(H)),L=()=>{V.box=void 0};return{move(e){V.box={from:C,to:V.inside(e)}},end(e){let{box:r}=V;L(),e&&r&&V.tell("node-selected",A6(V.drawing.nodes,r))},stop:L}};function A6(V,{from:H,to:C}){let L=(e,r,M,t)=>e<Math.max(M,t)&&e+r>Math.min(M,t);return[...V].filter(([,{x:e,y:r}])=>L(e,D.width,H.x,C.x)&&L(r,D.height,H.y,C.y)).map(([e])=>e)}var $7=[R7,F7,E7,v5];var D7=V=>({move(H,C,L){if(!L)return;let e=r=>Math.hypot(r.x-L.x,r.y-L.y)||1;V.pan((H.x-C.x)/2,(H.y-C.y)/2),V.zoomAt(e(H)/e(C),{x:(H.x+L.x)/2,y:(H.y+L.y)/2})}});var N7=e1`
  <defs>
    ${["","-taken","-failed"].map(V=>e1`
        <marker id="arrow${V}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${V}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function W7({port:V,taken:H,path:C},L){let e=V==="on_error";return e1`
    <path class=${["link",H&&"taken",e&&"failed",L&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end="url(#arrow${e?"-failed":H?"-taken":""})"></path>`}var I7=({from:V,port:H,to:C,path:L},e)=>e1`
  <path class="grip" d=${L}
    @click=${r=>e(r,{from:V,port:H,to:C})}></path>`;function z7(V,H,C){if(!V||!H)return x;let{x:L,y:e}=V.at,M=C!==(V.port==="on_error")?`V ${(e+H.y)/2} H ${H.x} V ${H.y}`:`H ${(L+H.x)/2} V ${H.y} H ${H.x}`;return e1`<path class="link chosen" d="M ${L} ${e} ${M}"></path>`}function U7(V){let H=document.createElementNS("http://www.w3.org/2000/svg","path");return H.setAttribute("d",V),H.getPointAtLength(H.getTotalLength()/2)}function G7(V,{id:H,node:C,place:L,run:e,selected:r,pills:M,refused:t,click:o,focus:a}){let A=b(C),i=e?.visits[H]??0,n=e?k2(e,H)?.outcome:void 0,d=e?n5(V,H,C,e):b2(V,C);return p`
    <button
      class=${J({node:!0,card:!0,[`is-${n}`]:!!n,unreached:!!e&&!i,disabled:!C.enabled,selected:r,filled:M,refused:t})}
      data-id=${H}
      style="left:${L.x}px;top:${L.y}px;--tint:${A.color}"
      aria-pressed=${r?"true":"false"}
      title=${d}
      @click=${o}
      @focus=${a}
    >
      <span class="kind"
        >${y(A.icon,l(V.language,A.label))}</span
      >
      <span class="words">
        <span class="title">${C1(H,C)}</span>
        ${M?x:p`<span class="line">
                ${!e&&!C.enabled?l(V.language,"disabled"):d}
              </span>`}
      </span>
      ${n?p`
              <span class="badge outcome-${n}">
                ${y(J1[n])}
                ${i>1?p`<span class="count">${i}×</span>`:x}
              </span>
            `:x}
    </button>
  `}var Q7=2;function K7({id:V,place:H,lead:C,apart:L,values:e,open:r,click:M}){let t=n=>{let{name:d,label:v,shown:u,named:F}=n,N=W=>M(W,n);return p`
      <button
        class=${J({pill:!0,empty:!u,open:d===r})}
        data-value=${d}
        title=${u?`${v}: ${u}`:v}
        aria-haspopup="dialog"
        @click=${N}
      >
        ${F&&u?p`<span class="name">${v}</span>`:x}
        ${u||`${v}\u2026`}
      </button>
    `},[o,...a]=e.slice(0,Q7),A=e.length-Q7,i=C&&(L||!a.length);return p`
    <div class="pills" data-id=${V} style="left:${H.x}px;top:${H.y}px">
      <div class="row">
        ${C?p`<span class="lead" title=${C}>${C}</span>`:x}
        ${i?x:t(o)}
      </div>
      <div class="row">
        ${i?t(o):x} ${a.map(t)}
        ${A>0?p`<span class="more">+${A}</span>`:x}
      </div>
    </div>
  `}var j7=w`
  :host {
    display: block;
    position: relative;
    overflow: hidden;
  }
  .stage {
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    background-color: var(--primary-background-color, #fafafa);
  }
  .stage:active {
    cursor: grabbing;
  }
  .grid {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image: radial-gradient(
      circle,
      color-mix(in srgb, var(--quiet) 45%, transparent) 1px,
      transparent 1.5px
    );
  }
  .world {
    position: absolute;
    transform-origin: 0 0;
  }
  .frame {
    position: absolute;
    border: 2px solid var(--line);
    border-radius: 16px;
  }
  .frame header {
    display: flex;
    align-items: center;
    height: 56px;
    padding: 0 8px 0 20px;
  }
  .frame h2 {
    flex: 1;
    min-width: 0;
    margin: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 18px;
    font-weight: 500;
  }
  .links {
    position: absolute;
    overflow: visible;
    pointer-events: none;
  }
  .link {
    fill: none;
    stroke: color-mix(in srgb, var(--quiet) 65%, transparent);
    stroke-width: 2;
  }
  .traced .link:not(.taken) {
    stroke-dasharray: 5 5;
    opacity: 0.7;
  }
  .link.taken {
    stroke: var(--ok);
    stroke-width: 3.5;
  }
  .link.failed {
    stroke: var(--bad);
  }
  .arrow-failed {
    fill: var(--bad);
  }
  .arrow {
    fill: var(--quiet);
  }
  .arrow-taken {
    fill: var(--ok);
  }
  .label {
    position: absolute;
    line-height: 18px;
    padding: 0 4px;
    white-space: nowrap;
    border-radius: 8px;
    background: var(--primary-background-color, #fafafa);
    color: var(--quiet);
    font-size: 12px;
    pointer-events: none;
  }
  .node {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 10px;
    width: ${D.width}px;
    height: ${D.height}px;
    padding: 8px 10px;
    text-align: left;
    cursor: pointer;
  }
  .kind {
    display: grid;
    place-items: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: var(--tint);
    background: color-mix(in srgb, var(--tint) 16%, transparent);
  }
  .words {
    flex: 1;
    min-width: 0;
  }
  .title {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 500;
  }
  .line {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--quiet);
    font-size: 12px;
    line-height: 1.35;
  }
  .filled .words {
    align-self: flex-start;
  }
  /* On top of a node, where its words would be. Only the values can be clicked, and the
     rest goes to the node below. */
  .pills {
    position: absolute;
    width: ${D.width}px;
    height: ${D.height}px;
    padding: 31px 5px 0 59px;
    font-size: 12px;
    line-height: 18px;
    pointer-events: none;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 22px;
  }
  .lead {
    flex: 0 1 auto;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--quiet);
  }
  .more {
    flex: none;
    color: var(--quiet);
  }
  .pill {
    flex: 0 1 auto;
    min-width: 32px;
    padding: 0 6px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    border: 1px solid transparent;
    border-radius: 9px;
    background: color-mix(in srgb, var(--busy) 16%, transparent);
    line-height: 18px;
    pointer-events: auto;
  }
  .pill:hover,
  .pill.open {
    border-color: var(--busy);
  }
  .pill.empty {
    border: 1px dashed var(--quiet);
    background: none;
    color: var(--quiet);
  }
  .pill .name {
    color: var(--quiet);
  }
  .connecting .pill {
    pointer-events: none;
  }
  :host([editing]:not([narrow])) .node {
    cursor: move;
  }
  .connecting .node:not(.refused) {
    cursor: pointer;
    border-color: var(--busy);
  }
  .connecting .refused {
    opacity: 0.5;
  }
  .grip {
    fill: none;
    stroke: transparent;
    stroke-width: 22;
    pointer-events: stroke;
    cursor: pointer;
  }
  .link.chosen {
    stroke: var(--busy);
    stroke-width: 4;
  }
  .dot {
    position: absolute;
    width: 16px;
    height: 16px;
    margin: -8px;
    padding: 0;
    border: 2px solid var(--quiet);
    border-radius: 50%;
    background: var(--card);
    cursor: crosshair;
  }
  /* Easier to hit than it looks. */
  .dot::before {
    content: "";
    position: absolute;
    inset: -8px;
    border-radius: 50%;
  }
  :host([narrow]) .dot::before {
    inset: -14px;
  }
  .dot.failed {
    border-color: var(--bad);
  }
  .dot:hover,
  .dot.active {
    border-color: var(--busy);
    background: var(--busy);
  }
  .remove {
    position: absolute;
    width: 36px;
    height: 36px;
    margin: -18px;
    color: var(--bad);
    background: var(--card);
  }
  .remove:hover {
    background: color-mix(in srgb, var(--bad) 15%, var(--card));
  }
  .hint {
    position: absolute;
    top: 12px;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 4px;
    width: max-content;
    max-width: calc(100% - 24px);
    min-height: 40px;
    padding: 0 0 0 16px;
    transform: translateX(-50%);
  }
  /* Below the toolbar. */
  :host([editing]:not([narrow])) .hint {
    top: 68px;
  }
  .box {
    position: absolute;
    border: 1px dashed var(--busy);
    background: color-mix(in srgb, var(--busy) 12%, transparent);
    pointer-events: none;
  }
  .hint.words {
    padding: 8px 16px;
  }
  .badge {
    position: absolute;
    top: -11px;
    right: -8px;
    display: flex;
    align-items: center;
    gap: 2px;
    border-radius: 12px;
    background: var(--card);
  }
  .count {
    padding-right: 7px;
    font-size: 12px;
    font-weight: 500;
  }
  .is-done,
  .is-yes {
    border: 2px solid var(--ok);
  }
  .is-error {
    border: 2px solid var(--bad);
  }
  .is-running {
    border: 2px solid var(--busy);
    animation: busy 1.6s ease-in-out infinite;
  }
  .is-no,
  .is-skipped,
  .is-stopped,
  .is-cancelled {
    border: 2px solid var(--quiet);
  }
  .unreached,
  .disabled {
    border-style: dashed;
  }
  .unreached .kind,
  .disabled .kind {
    filter: grayscale(1);
    opacity: 0.6;
  }
  .unreached .title,
  .disabled .title {
    color: var(--quiet);
  }
  .node.selected {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--busy) 55%, transparent);
  }
  @keyframes busy {
    50% {
      box-shadow: 0 0 0 5px color-mix(in srgb, var(--busy) 25%, transparent);
    }
  }
  .zoom {
    position: absolute;
    right: 12px;
    bottom: 12px;
    display: flex;
    padding: 2px;
  }
`;var n6=5,d6=56,p6=50,m6=60,l6=({nodes:V,layout:H},C)=>T2(V,D,C,H),s6=({from:V,to:H})=>p`
  <div
    class="box"
    style="left:${Math.min(V.x,H.x)}px;top:${Math.min(V.y,H.y)}px;
    width:${Math.abs(V.x-H.x)}px;height:${Math.abs(V.y-H.y)}px"
  ></div>
`,P=class extends S{constructor(){super(...arguments);this.draw=l6;this.selected=[];this.narrow=!1;this.editing=!1;this.view={x:0,y:0,zoom:1};this.drawing=T2({},D);this.shown=e3("overlays");this.snapping=e3("snap",["on"]).length>0;this._size={width:0,height:0};this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>{let{width:C,height:L}=this._stage.getBoundingClientRect();this._size={width:C,height:L},this._untouched&&this._fit()});this._wheel=C=>{C.preventDefault(),C.ctrlKey||C.metaKey?this.zoomAt(Math.exp(-C.deltaY/200),d1(C)):this.pan(-C.deltaX,-C.deltaY)};this._choose=(C,L)=>{this._dragging||this.from||(C.stopPropagation(),this._link=L,this.updateComplete.then(()=>this._removeButton?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this.from=this.box=this._link=this._gesture=void 0,this._open=void 0),!C.has("flow")&&!C.has("narrow"))return;let L=C.get("flow"),e=L?.flow_id===this.flow.flow_id&&!C.has("narrow");if(e&&L.nodes===this.flow.nodes&&L.layout===this.flow.layout)return;let{origin:r}=this.drawing,M=performance.now();this.drawing=this.draw(this.flow,this.narrow);let t=Math.round(performance.now()-M);if(t>p6&&T(`drawing took ${t} ms`,this.flow.flow_id),this._untouched=!e||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!L?.layout)return;let{x:o,y:a,zoom:A}=this.view,i=this.drawing.origin;this.view={x:o+(r.x-i.x)*A,y:a+(r.y-i.y)*A,zoom:A}}get places(){let{nodes:C,origin:L}=this.drawing;return Object.fromEntries([...C].map(([e,{x:r,y:M}])=>[e,[Math.round(r-L.x),Math.round(M-L.y)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit(),this._window?.place()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,L={}){return l(this.hass.language,C,L)}_fit(C=!!this.drawing.frames&&!this.narrow){let L=this._space,e=this.drawing;if(!L.width||!L.height||!e.width)return;let r=Object.keys(this.flow.nodes).find(a=>this._starts(a)),M=r&&e.nodes.get(r)||{x:0,y:0},t=C?{...L,height:L.height-m6}:L,o=c7(t,e,M,this.narrow,C);this.view={...o,y:o.y+L.top}}get _space(){let{width:C,height:L}=this._stage.getBoundingClientRect(),e=this.editing&&!this.narrow?d6:0;return{width:C,height:L-e,top:e}}fitAll(){this._fit(!0)}_starts(C){let L=this.flow.nodes[C];return!!(L&&b(L).starts)}zoomAt(C,L){let e=this._stage.getBoundingClientRect();this._untouched=!1,this.view=Z7(this.view,C,{x:L.x-e.x,y:L.y-e.y})}zoomMiddle(C){let{x:L,y:e,width:r,height:M}=this._stage.getBoundingClientRect();this.zoomAt(C,{x:L+r/2,y:e+M/2})}pan(C,L){this._untouched=!1,this.view={...this.view,x:this.view.x+C,y:this.view.y+L}}toggle(C){let L=this.shown.filter(e=>e!==C);this.shown=L.length<this.shown.length?L:[...L,C],r3("overlays",this.shown)}toggleSnap(){this.snapping=!this.snapping,r3("snap",this.snapping?["on"]:[])}nodeAt(C){return(C instanceof Element?C.closest(".node, .pills"):null)?.dataset.id}nodeUnder({x:C,y:L}){return this.nodeAt(this.renderRoot.elementFromPoint(C,L))}inside({x:C,y:L}){let e=this._stage.getBoundingClientRect(),{view:r}=this;return{x:(C-e.x-r.x)/r.zoom,y:(L-e.y-r.y)/r.zoom}}connect(C){let L=this.from;this.from=this.pointer=void 0,!(!L||!C||C===L.from||this._starts(C))&&this.tell("connected",{from:L.from,port:L.port,to:C})}tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}_remove(){let C=this._link;this._link=void 0,C&&this.tell("disconnected",C)}_key(C){C.key==="Escape"&&(this.from=this._link=void 0),!(!this._link||C.key!=="Delete"&&C.key!=="Backspace")&&(C.preventDefault(),this._remove())}_down(C){if(!(C.pointerType==="mouse"&&C.button!==0)){if(this._pointers.set(C.pointerId,d1(C)),this._pointers.size>1){this._gesture?.stop?.(),this.from=this.pointer=void 0,this._gesture=D7(this);return}this._pressed=d1(C),this._dragging=!1;for(let L of $7)if(this._gesture=L(this,C))break;this.from&&(this._link=void 0)}}_drag(C){let L=this._pointers.get(C.pointerId);if(!L)return;let e=d1(C);if(!this._dragging&&this._pressed){if(Math.hypot(e.x-this._pressed.x,e.y-this._pressed.y)<n6)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}this._pointers.set(C.pointerId,e);let r=[...this._pointers].find(([M])=>M!==C.pointerId)?.[1];this._gesture?.move(e,L,r)}_up(C){this._pointers.delete(C.pointerId)&&(this._gesture?.end?.(C.type==="pointerup"?d1(C):void 0),this._gesture=this._pointers.size?v5(this,C):void 0)}_clickEmpty(C){this._click(C)}_stopConnecting(){this.from=void 0}_click(C,L){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this.from){this.connect(L);return}if(L&&this.editing&&(C.shiftKey||C.ctrlKey||C.metaKey)){let e=this.selected.filter(M=>M!==L),r=e.length===this.selected.length;this.tell("node-selected",r?[...e,L]:e);return}this.tell("node-selected",L?[L]:[])}show(C){let L=this.drawing.nodes.get(C);if(!L||this._pointers.size)return;this._stage.scrollTo(0,0);let e=this._space,{x:r,y:M}=f7({...this.view,y:this.view.y-e.top},L,e);(r||M)&&this.pan(r,M)}render(){let{x:C,y:L,zoom:e}=this.view,r=this.drawing,M=new Set(this.run?.links.map(d=>d.join(" "))),t=r.links.map(d=>({...d,taken:M.has(`${d.from} ${d.port} ${d.to}`)}));t.sort((d,v)=>Number(d.taken)-Number(v.taken));let o=new Set(r.links.map(d=>`${d.from} ${d.port}`)),a=r.exits.filter(({from:d,port:v})=>v!=="next"&&(o.has(`${d} ${v}`)||this.editing&&v!=="on_error")),A=d=>d.from===this._link?.from&&d.port===this._link.port&&d.to===this._link.to,i=t.find(A),n=i&&U7(i.path);return p`
      <div
        class=${J({stage:!0,traced:!!this.run,connecting:!!this.from})}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${this._clickEmpty}
        @keydown=${this._key}
      >
        ${this._overlays(!0)}
        <div
          class="world"
          style="transform: translate(${C}px, ${L}px) scale(${e})"
        >
          ${r.frames?.map(d=>this._frame(d))}
          <svg
            class="links"
            width=${r.width}
            height=${r.height}
            aria-hidden="true"
          >
            ${N7} ${t.map(d=>W7(d,d===i))}
            ${this.editing?t.map(d=>I7(d,this._choose)):x}
            ${z7(this.from,this.pointer,this.narrow)}
          </svg>
          ${a.map(({label:d,port:v,from:u})=>p`
              <span class="label" style="left:${d.x}px;top:${d.y}px">
                ${this._text(q5(this.flow.nodes[u],v))}
              </span>
            `)}
          ${_0(r.nodes,([d])=>d,([d,v])=>this._node(d,v))}
          ${this.editing?r.exits.map(d=>this._dot(d)):x}
          ${i&&n?T7(n,this._text("disconnect",{name:this._name(i.to)}),()=>this._remove()):x}
          ${this.box?s6(this.box):x}
        </div>
      </div>
      ${this.editing&&!r.nodes.size?p`<div class="hint words card" role="status">
              ${this._text("new_flow_help")}
            </div>`:x}
      ${this.from?p`
              <div class="hint card" role="status">
                ${this._text("connect_to",{name:this._name(this.from.from)})}
                <button
                  class="round"
                  title=${this._text("cancel")}
                  aria-label=${this._text("cancel")}
                  @click=${this._stopConnecting}
                >
                  ${y(g1)}
                </button>
              </div>
            `:x}
      ${this._overlays(!1)} ${this._openValue()}
      <flow-actions
        class="zoom card"
        .language=${this.hass.language}
        .groups=${_7}
        .context=${this}
      ></flow-actions>
    `}_valuesOf(C){let L=this.flow.nodes[C];if(!this.editing||this.narrow||!L?.enabled)return;let e=b(L).values?.(this.hass,L.config);return e?.values.length?e:void 0}_pills(C,L){let e=this._valuesOf(C);if(!e)return x;let r=(t,o)=>{if(this._dragging||t.shiftKey||t.ctrlKey||t.metaKey){this._click(t,C);return}t.stopPropagation(),this._link=void 0,this._open={id:C,value:o,anchor:t.currentTarget}},M=this._open?.id===C?this._open.value.name:void 0;return K7({id:C,place:L,...e,open:M,click:r})}_openValue(){if(!this._open)return x;let{id:C,value:L,anchor:e}=this._open,r=this._valuesOf(C)?.values.find(({name:o})=>o===L.name)??L,M=({detail:o})=>this.tell("node-changed",{id:C,config:o}),t=()=>{this._open?.anchor===e&&(this._open=void 0)};return e5(e,p`
        <flow-value
          .hass=${this.hass}
          .value=${r}
          .anchor=${e}
          @changed=${M}
          @closed=${t}
        ></flow-value>
      `)}_overlays(C){return x5.filter(L=>this.shown.includes(L.name)&&!!L.behind===C&&!(L.wide&&this.narrow)).map(L=>L.render(this._overlayContext))}get _overlayContext(){let{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o}=this;return{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o,size:this._size,centerOn:a=>{this._untouched=!1,this.view=h7(this.view,a,this._size)}}}_name(C){return C1(C,this.flow.nodes[C])}_dot(C){let{from:L,port:e}=C,r=this._text("connect",{name:this._name(L),port:this._text(q5(this.flow.nodes[L],e))}),M=this.from?.from===L&&this.from.port===e;return B7(C,r,M,()=>{this._dragging=!1,this.from=C})}_frame(C){let{x:L,y:e,width:r,height:M}=C;return p`
      <section
        class="frame"
        data-id=${C.id}
        style="left:${L}px;top:${e}px;width:${r}px;height:${M}px"
      >
        ${this.head?.(C)}
      </section>
    `}_node(C,L){let e=this.flow.nodes[C];if(!e)return x;let r=this._pills(C,L),M=G7(this.hass,{id:C,node:e,place:L,run:this.run,selected:this.selected.includes(C),pills:r!==x,refused:!!this.from&&(this._starts(C)||this.from?.from===C),click:t=>this._click(t,C),focus:()=>this.show(C)});return p`${M}${r}`}};P.styles=[B,j7],m([s({attribute:!1})],P.prototype,"hass",2),m([s({attribute:!1})],P.prototype,"flow",2),m([s({attribute:!1})],P.prototype,"run",2),m([s({attribute:!1})],P.prototype,"draw",2),m([s({attribute:!1})],P.prototype,"head",2),m([s({attribute:!1})],P.prototype,"selected",2),m([s({type:Boolean,reflect:!0})],P.prototype,"narrow",2),m([s({type:Boolean,reflect:!0})],P.prototype,"editing",2),m([f()],P.prototype,"from",2),m([f()],P.prototype,"pointer",2),m([f()],P.prototype,"box",2),m([f()],P.prototype,"view",2),m([f()],P.prototype,"shown",2),m([f()],P.prototype,"snapping",2),m([f()],P.prototype,"_size",2),m([f()],P.prototype,"_link",2),m([f()],P.prototype,"_open",2),m([r1(".stage")],P.prototype,"_stage",2),m([r1("flow-value")],P.prototype,"_window",2),m([r1(".remove")],P.prototype,"_removeButton",2),P=m([g("flow-canvas")],P);var K1=class extends S{constructor(){super(...arguments);this.cards=[]}render(){let{context:C}=this;return this.cards.map(L=>L.shows?.(C)??!0?L.render(C):x)}};K1.styles=[B,w1,b1],m([s({attribute:!1})],K1.prototype,"cards",2),m([s({attribute:!1,hasChanged:()=>!0})],K1.prototype,"context",2),K1=m([g("flow-cards")],K1);var F2=["trigger","condition","action"];var B1=V=>V.layout;function u5(V,H){let C=V;for(let L=2;C in H;L++)C=`${V}_${L}`;return C}var c5=(V,H)=>({type:z1(V).type,enabled:V.enabled!==!1,links:H,config:V});var t2={x:340,y:160};function x6(V,H){let{type:C,nameOf:L}=z1(V),e=V.alias??V[C],M=(typeof e=="string"&&e?e:L?.(V)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);return u5(M||C,H)}function v6(V,H){let C=Object.values(B1(V)??{}),L=H&&B1(V)?.[H],[e,r]=L?[L[0]+t2.x,L[1]]:[Math.min(0,...C.map(t=>t[0])),Math.max(-t2.y,...C.map(t=>t[1]))+t2.y],M=r;for(;C.some(t=>Math.abs(t[0]-e)<240&&Math.abs(t[1]-M)<100);)M+=t2.y;return[e,M]}function q7(V,H,C){let L=x6(H,V.nodes),e=c5(z1(H).clean?.(H)??H,{}),r={...V.nodes,[L]:e},M=C===void 0?void 0:V.nodes[C],t;if(C!==void 0&&M&&!b(e).starts){t=C;let A=L2(M).slice(0,b(M).twoSided?2:1).find(i=>!M.links[i]?.length);A&&(r[C]={...M,links:{...M.links,[A]:[L]}})}let o=V.layout&&{...V.layout,[L]:v6(V,t)};return{flow:{...V,nodes:r,layout:o},id:L}}function M3(V,H){return Object.fromEntries(Object.entries(V).map(([C,L])=>{if(!Object.values(L.links).some(r=>r.some(M=>H.includes(M))))return[C,L];let e=Object.entries(L.links).map(([r,M])=>[r,M.filter(t=>!H.includes(t))]);return[C,{...L,links:Object.fromEntries(e)}]}))}var Y7=(V,H)=>Object.entries(V.nodes).some(([C,L])=>Object.values(L.links).some(e=>H.includes(C)?e.length>0:e.some(r=>H.includes(r))));function X7(V,H){let C=M3(V.nodes,H);for(let L of H)C[L]={...C[L],links:{}};return{...V,nodes:C}}function o2(V,H){let C=L=>Object.fromEntries(Object.entries(L).filter(([e])=>!H.includes(e)));return{...V,nodes:M3(C(V.nodes),H),layout:V.layout&&C(V.layout)}}function Z5(V,H,C){let L=c5(C,{});for(let e of L2(L)){let r=V.nodes[H].links[e];r&&(L.links[e]=r)}return{...V,nodes:{...V.nodes,[H]:L}}}function E2(V,H,C=V.selected.length===1?V.selected[0]:void 0){let{session:L,select:e,text:r}=V;for(let M of H){let t=z1(M).refuses?.(M);if(L.set({error:t&&r("edit_tree",{name:t})}),t)return;let{flow:o,id:a}=q7(L.draft,M,C);L.change(o),C=a,e([a])}}function S5(V,H,C){let{session:L}=V,[e,...r]=C;if(!e){L.change(o2(L.draft,[H]));return}L.change(Z5(L.draft,H,e),`settings ${H}`),r.length&&E2(V,r,H)}var J7={label:"add_node",icon:O1,menu(V){let{addWith:H,text:C}=V;return[...F2.map(L=>{let{label:e,icon:r,color:M}=b({type:L});return{label:C(e),icon:r,color:M,run:()=>H(L)}}),...A5.flatMap(({add:L,icon:e,color:r})=>L?{label:C(L.label),icon:e,color:r,run:()=>E2(V,[L.config])}:[])]}};var t3=(V,H)=>({...V,layout:{...V.layout,...H}});function T1(V,H,C,L){let e=B1(V);if(!e)return V;let r=C==="x"?0:1,M=L(...H.map(o=>e[o][r])),t=H.map(o=>{let[a,A]=e[o];return[o,C==="x"?[M,A]:[a,M]]});return t3(V,Object.fromEntries(t))}var C4={label:"align_bottom",icon:T3,shortcuts:["ctrl+shift+arrowdown"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(T1(H,C,"y",Math.max))};var H4={label:"align_left",icon:P3,shortcuts:["ctrl+shift+arrowleft"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(T1(H,C,"x",Math.min))};var V4={label:"align_right",icon:B3,shortcuts:["ctrl+shift+arrowright"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(T1(H,C,"x",Math.max))};var L4={label:"align_top",icon:R3,shortcuts:["ctrl+shift+arrowup"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(T1(H,C,"y",Math.min))};var e4={label:"arrange",icon:q3,hidden:({narrow:V})=>V,enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:V=>V.arrange()};var u6=40;function i2(V,H){let C={};for(let e of H){let r=V.nodes[e],M=Object.entries(r.links).map(([t,o])=>[t,o.filter(a=>H.includes(a))]);C[e]={...r,links:Object.fromEntries(M)}}let L=B1(V);return{nodes:C,places:L&&Object.fromEntries(H.map(e=>[e,L[e]]))}}function h5(V,H){let C={...V.nodes},L=new Map;for(let r of Object.keys(H.nodes)){let M=r in C?u5(r.replace(/_\d+$/,""),C):r;L.set(r,M),C[M]=H.nodes[r]}for(let[r,M]of L){let t=Object.entries(H.nodes[r].links).map(([o,a])=>[o,a.map(A=>L.get(A))]);C[M]={...H.nodes[r],links:Object.fromEntries(t)}}let e=V.layout&&{...V.layout,...c6(V,H,L)};return{flow:{...V,nodes:C,layout:e},ids:[...L.values()]}}function c6(V,H,C){let L=new Set(Object.values(B1(V)??{}).map(String)),e=Object.keys(H.nodes).map((t,o)=>[t,H.places?.[t]??[0,o*t2.y]]),r=0,M=([t,o])=>[t+r,o+r];for(;e.some(([,t])=>L.has(String(M(t))));)r+=u6;return Object.fromEntries(e.map(([t,o])=>[C.get(t),M(o)]))}var o3,R1={get part(){return o3},set part(V){o3=V},get size(){return Object.keys(o3?.nodes??{}).length}};var r4={label:"copy",icon:z3,shortcuts:["ctrl+c"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){R1.part=i2(H,C),V.set({})}};var M4={label:"cut",icon:U3,shortcuts:["ctrl+x"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){R1.part=i2(H,C),V.change(o2(H,C))}};var t4={label:"disconnect_nodes",icon:C0,shortcuts:["ctrl+shift+d"],enabled:({draft:V,selected:H})=>Y7(V,H),run:({session:V,draft:H,selected:C})=>V.change(X7(H,C))};var o4={label:"duplicate",icon:G3,shortcuts:["ctrl+d"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C,select:L}){let{flow:e,ids:r}=h5(H,i2(H,C));V.change(e),L(r)}};var i4={label:"paste",icon:Q3,shortcuts:["ctrl+v"],count:()=>R1.size,enabled:()=>R1.size>0,run({session:V,draft:H,select:C}){let{flow:L,ids:e}=h5(H,R1.part);V.change(L),C(e)}};var a4={label:"redo",icon:t0,shortcuts:["ctrl+shift+z","ctrl+y"],enabled:({session:V})=>V.canRedo,run:({session:V})=>V.redo()};var A4={label:"remove_node",icon:Y2,shortcuts:["delete","backspace"],danger:!0,enabled:({selected:V})=>V.length>0,run:({session:V,draft:H,selected:C})=>V.change(o2(H,C))};var n4={label:"run_nodes",icon:Y1,shortcuts:["ctrl+enter"],enabled:({draft:V,selected:H})=>H.length>0&&H.every(C=>b(V.nodes[C]).runs),async run({hass:V,session:H,draft:C,selected:L,notify:e,text:r}){let M=L.map(o=>{let{enabled:a,...A}=C.nodes[o].config;return A}),t=L.map(o=>C1(o,C.nodes[o])).join(", ");H.set({error:void 0});try{await V.callWS({type:"execute_script",sequence:M}),e(r("run_nodes_done",{name:t}))}catch(o){T("the nodes failed",o),H.set({error:r("run_nodes_failed",{name:t,error:$(o,V)})})}}};var d4={label:"select_all",icon:a0,shortcuts:["ctrl+a"],enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:({draft:V,select:H})=>H(Object.keys(V.nodes))};function p4({draft:V,selected:H}){let C=H.filter(L=>V.nodes[L].enabled).length;return C===H.length?"on":C?"both":"off"}var m4={label:V=>({on:"disable",off:"enable",both:"toggle"})[p4(V)],icon:V=>({on:$3,off:D3,both:p0})[p4(V)],shortcuts:["ctrl+e"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){let L=H;for(let e of C){let{enabled:r,...M}=L.nodes[e].config;L=Z5(L,e,L.nodes[e].enabled?{...M,enabled:!1}:M)}V.change(L)}};var l4={label:"undo",icon:m0,shortcuts:["ctrl+z"],enabled:({session:V})=>V.canUndo,run:({session:V})=>V.undo()};var s4=[[J7],[l4,a4],[n4],[d4],[o4,r4,M4,i4],[t4,m4],[H4,V4,L4,C4,e4],[A4]];var x4={shows:({session:V,running:H})=>V.rebuilt&&H,render:({text:V})=>p`<section class="card" role="status">${V("edit_busy")}</section>`};var v4=({session:V,flow:H,text:C})=>V.outdated(H)?C("edit_changed"):V.error,u4={shows:V=>!!v4(V),render:V=>p`<section class="card error" role="alert">
      ${v4(V)}
    </section>`};var c4={shows:({session:V})=>V.leaving,render:({session:V,leave:H,text:C})=>{let L=()=>V.set({leaving:!1});return p`
      <section class="card" role="alert">
        <p>${C("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${H}>${C("edit_discard")}</button>
          <button class="main" @click=${L}>${C("edit_continue")}</button>
        </div>
      </section>
    `}};var Z4={name:"alias",required:!0,selector:()=>({text:{}})};var S4={name:"description",selector:()=>({text:{multiline:!0}})};var a2=(V,H,C)=>({select:{mode:"dropdown",options:C.map(L=>({value:L,label:V(`${H}_${L}`)}))}}),f5=V=>({number:{min:1,max:V,mode:"box"}});var h4={name:"initial_state",usual:"last",more:!0,selector:V=>a2(V,"initial_state",["last","on","off"]),read:V=>V?"on":"off",write:V=>V==="on"};var Z6=["silent","debug","info","warning","error","critical"],f4={name:"max_exceeded",usual:"warning",more:!0,selector:V=>a2(V,"max_exceeded",Z6),read:V=>String(V).toLowerCase()};var g4={name:"max_steps",usual:1e3,more:!0,selector:()=>f5(1e5)};var O4={name:"max",usual:10,shows:V=>V.mode==="queued"||V.mode==="parallel",selector:()=>f5(100)};var y4={name:"mode",usual:"single",selector:V=>a2(V,"mode",["single","restart","queued","parallel"])};var w4={name:"trigger_variables",more:!0,selector:()=>({object:{}})};var g5=[Z4,S4,y4,O4,h4,f4,g4,w4];var S6=new Map(g5.map(V=>[V.name,V]));function i3(V){let H={...V};for(let{name:C,usual:L,read:e}of g5)C in H?H[C]=e?e(H[C]):H[C]:L!==void 0&&(H[C]=L);return H}function b4(V,H){let C=i3(V),L={...V};for(let e of new Set([...Object.keys(C),...Object.keys(H)])){let r=H[e];if(r===C[e])continue;let{usual:M,write:t}=S6.get(e)??{};r==null||r===""||r===M?delete L[e]:L[e]=t?t(r):r}return L}function k4(V,H){let C=g5.filter(e=>e.shows?.(V)??!0),L=({name:e,required:r,selector:M})=>({name:e,selector:M(H),...r&&{required:r}});return[...C.filter(({more:e})=>!e).map(L),{name:"",type:"expandable",flatten:!0,title:H("property_more"),schema:C.filter(({more:e})=>e).map(L)}]}var _4=(V,H)=>V?H(`property_${V}`):"";var A2=class extends S{constructor(){super(...arguments);this.properties={};this._say=C=>l(this.hass.language,C);this._label=({name:C})=>_4(C,this._say)}_changed(C){C.stopPropagation();let L=b4(this.properties,C.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:L}))}render(){let C=i3(this.properties);return p`
      <ha-form
        .hass=${this.hass}
        .data=${C}
        .schema=${k4(C,this._say)}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>
    `}};m([s({attribute:!1})],A2.prototype,"hass",2),m([s({attribute:!1})],A2.prototype,"properties",2),A2=m([g("flow-properties")],A2);var P4={shows:({selected:V})=>!V.length,render(V){let{hass:H,draft:C,session:L,text:e}=V,r=({detail:M})=>{let t=String(M.alias??C.flow_id);L.change({...C,alias:t,properties:M},"properties")};return p`
      <section class="card properties">
        <h2>${e("properties")}</h2>
        <flow-properties
          .hass=${H}
          .properties=${C.properties}
          @properties=${r}
        ></flow-properties>
        ${L.deleting?f6(V):C.flow_id?h6(V):x}
      </section>
    `}},h6=({session:V,text:H})=>{let C=()=>V.set({deleting:!0});return p`
    <button class="plain remove" ?disabled=${V.saving} @click=${C}>
      ${y(Y2)} ${H("delete_flow")}
    </button>
  `},f6=({flow:V,session:H,remove:C,text:L})=>{let e=()=>H.set({deleting:!1});return p`
    <div role="alert">
      <p>${L("delete_sure",{name:V.alias})}</p>
      <div class="start">
        <button class="plain" @click=${e}>${L("cancel")}</button>
        <button class="plain remove" @click=${C}>
          ${L("delete_yes")}
        </button>
      </div>
    </div>
  `};var F1=class extends S{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:L,...e}=this.config;return C?{alias:C,...e}:e}}}render(){return[this._name,...this.fields].map(({label:C,selector:L,value:e,change:r})=>{let M=t=>{t.stopPropagation();let o=[r(t.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:o}))};return p`
          <ha-selector
            .hass=${this.hass}
            .label=${l(this.hass.language,C)}
            .selector=${L}
            .value=${e}
            .required=${!1}
            @value-changed=${M}
          ></ha-selector>
        `})}};F1.styles=w`
    :host {
      display: block;
    }
  `,m([s({attribute:!1})],F1.prototype,"hass",2),m([s({attribute:!1})],F1.prototype,"config",2),m([s({attribute:!1})],F1.prototype,"fields",2),F1=m([g("flow-fields")],F1);var B4=".buttons ha-button",g6=60,O6=V=>new Promise(H=>{setTimeout(H,V)}),t1=class extends S{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}async _find(C){for(let L=0;L<g6&&this.isConnected;L++){let e=this._selector?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(e?.shadowRoot?.querySelector(C))return e;await O6(50)}}async _prepare(){if(!this.config)return;let C=await this._find(`ha-automation-${this.kind}-row`);if(C){let L=document.createElement("style");L.textContent=".buttons { display: none !important; }",C.shadowRoot.append(L),C.expandAll?.()}else this._missing=!customElements.get("ha-selector")}async pressAdd(){let C=await this._find(B4);return C?.shadowRoot.querySelector(B4).click(),!!C}_changed(C){C.stopPropagation();let L=C.detail.value??[];this.dispatchEvent(new CustomEvent("configs",{detail:L}))}render(){return this._missing?this.config?p`<p>${l(this.hass.language,"edit_no_settings")}</p>`:x:p`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${this._changed}
      ></ha-selector>
    `}};t1.styles=w`
    :host {
      display: block;
    }
  `,m([s({attribute:!1})],t1.prototype,"hass",2),m([s()],t1.prototype,"kind",2),m([s({attribute:!1})],t1.prototype,"config",2),m([s({type:Boolean})],t1.prototype,"narrow",2),m([f()],t1.prototype,"_missing",2),m([r1("ha-selector")],t1.prototype,"_selector",2),t1=m([g("flow-settings")],t1);var T4={shows:({selected:V})=>V.length===1,render(V){let H=V.selected[0];return e5(H,y6(V,H))}};function y6(V,H){let{hass:C,narrow:L,draft:e}=V,r=e.nodes[H],{editor:M}=b(r),t=o=>S5(V,H,o.detail);return typeof M=="function"?p`
      <section class="card">
        <flow-fields
          .hass=${C}
          .config=${r.config}
          .fields=${M(r.config)}
          @configs=${t}
        ></flow-fields>
      </section>
    `:p`
    <flow-settings
      .hass=${C}
      .kind=${M}
      .config=${r.config}
      .narrow=${L}
      @configs=${t}
    ></flow-settings>
  `}var R4={shows:({selected:V})=>V.length>1,render:({selected:V,text:H})=>p`
    <section class="card">
      <h2>${H("selected",{count:V.length})}</h2>
      <p class="hint">${H("selected_help")}</p>
    </section>
  `};var F4=[c4,u4,x4,T4,R4,P4];function E4(V,{from:H,port:C,to:L},e){let r=V.nodes[H],M=(r.links[C]??[]).filter(o=>o!==L),t={...r.links,[C]:e?[...M,L]:M};return{...V,nodes:{...V.nodes,[H]:{...r,links:t}}}}var E1=class extends S{constructor(){super(...arguments);this.narrow=!1}async open(C){let L=F2.indexOf(C);return await this._all[L]?.pressAdd()??!1}_added(C){this.dispatchEvent(new CustomEvent("configs",{detail:C.detail}))}render(){return F2.map(C=>p`
        <flow-settings
          .hass=${this.hass}
          .kind=${C}
          .narrow=${this.narrow}
          @configs=${this._added}
        ></flow-settings>
      `)}};E1.styles=w`
    :host {
      display: none;
    }
  `,m([s({attribute:!1})],E1.prototype,"hass",2),m([s({type:Boolean})],E1.prototype,"narrow",2),m([k3("flow-settings")],E1.prototype,"_all",2),E1=m([g("flow-adder")],E1);var O5=class{constructor(H){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.undone=[];this.version="";this.saved=!1;this.changed=H}get canUndo(){return this.history.length>0}get canRedo(){return this.undone.length>0}get rebuilt(){let[H,C]=[this.draft,this.original];return H?.nodes!==C?.nodes||H?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(H){return!this.saving&&H.nodes!==this.shown}create(H,C,L){this.shown=H.nodes,this.original=this.draft={...H,alias:C,layout:L,properties:{alias:C}},this.changed()}async open(H,C,L,e){try{let{flow_id:r}=C,M=await H.callWS({type:"flow/config",flow_id:r});if(e().nodes!==C.nodes){T("not editing, the flow changed in the meantime");return}let t=Object.fromEntries(Object.entries(C.nodes).map(([a,A])=>[a,{...A,config:M.nodes[a]}]));this.version=M.version,this.shown=C.nodes;let{properties:o}=M;this.original=this.draft={...C,nodes:t,layout:L,properties:o}}catch(r){T("cannot edit",r),this.error=$(r,H)}this.changed()}close(H=!1){H&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.undone=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(H,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft],T(C??"change",Object.keys(H.nodes))),this.undone=[],this.subject=C,this.error=void 0,this.draft=H,this.changed()}place(H){this.draft&&(this.draft={...this.draft,layout:H}),this.changed()}undo(){this._swap(this.history,this.undone)}redo(){this._swap(this.undone,this.history)}_swap(H,C){let L=H.pop();L&&(C.push(this.draft),this.draft=L,this.subject=this.error=void 0,this.changed())}set(H){Object.assign(this,H),this.changed()}async save(H,C){let L=this.draft;if(L.flow_id&&!this.dirty){T("nothing to save"),this.close();return}if(!Object.values(L.nodes).some(t=>b(t).starts)){this.set({error:l(H.language,"new_flow_help")});return}let{flow_id:e,properties:r}=L,M={nodes:this._changedNodes(),properties:r,...C&&{layout:C}};return this.leaving=!1,this._send(H,"edit_failed",async()=>{if(!e)return(await H.callWS({type:"flow/create",...M})).flow_id;await H.callWS({type:"flow/save",flow_id:e,version:this.version,...M}),this.saved=!0})}async remove(H){let{flow_id:C}=this.draft;return this.deleting=!1,await this._send(H,"delete_failed",async()=>(await H.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}_changedNodes(){let H=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:L,config:e}])=>[C,e===H[C]?.config?{links:L}:{links:L,settings:e}]))}async _send(H,C,L){this.saving=!0,this.error=void 0,this.changed();try{return await L()}catch(e){T(C,e),this.saving=!1,this.error=l(H.language,C,{error:$(e,H)}),this.changed();return}}};function n2(V,{entity_id:H,alias:C}){let L=V.states[H]?.state,e=r=>{let{checked:M}=r.target,t=M?"turn_on":"turn_off";V.callService("flow",t,{},{entity_id:H})};return p`
    <label class="switch">
      <input
        type="checkbox"
        role="switch"
        .checked=${L==="on"}
        aria-checked=${L==="on"?"true":"false"}
        ?disabled=${L!=="on"&&L!=="off"}
        aria-label=${l(V.language,"switch",{name:C})}
        @change=${e}
      />
      <span class="track"></span>
    </label>
  `}function R(V,H=!1){history[H?"replaceState":"pushState"](null,"",V),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:H}}))}function $4(V,H){V.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))}var D4={label:"edit",icon:r0,run:V=>V.edit()};var N4={label:"add_other",icon:J2,run:V=>V.together()};var W4=[[N4,D4]];function d2(V,H=""){if(Array.isArray(V))return V.length?V.map(C=>{let L=d2(C,`${H}  `);return`${H}- ${L.trimStart()}`}).join(`
`):"[]";if(O(V)){let C=Object.entries(V);return C.length?C.map(([L,e])=>Array.isArray(e)&&e.length||O(e)&&Object.keys(e).length?`${H}${L}:
${d2(e,`${H}  `)}`:`${H}${L}: ${d2(e)}`.trimEnd()).join(`
`):"{}"}return V==null?"":typeof V=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(V)?JSON.stringify(V):V:String(V)}var Z1=class extends S{constructor(){super(...arguments);this.nodeId=""}_text(C,L={}){return l(this.hass.language,C,L)}render(){let{nodeId:C,node:L,run:e}=this,r=e?.steps.filter(o=>o.node===C)??[],M=e?.visits[C]??0,t=Object.fromEntries(Object.entries(r.at(-1)?.details??{}).map(([o,a])=>[o||C,a]));return p`
      <section class="card">
        <h2>${C1(C,L)}</h2>
        <p class="hint">
          ${this._text(b(L).label)}${L.enabled?"":` \xB7 ${this._text("disabled")}`}
          ${b2(this.hass,L)?p`· ${b2(this.hass,L)}`:x}
        </p>
        ${e?p`<p class="happened">${n5(this.hass,C,L,e)}</p>`:x}
        ${M>1?p`
                <p class="hint">
                  ${this._text("times",{count:M})}.
                  ${this._text("last_visits")}:
                </p>
                <ul>
                  ${r.slice(-5).reverse().map(o=>p`
                        <li>
                          ${X(this.hass,o.started)} ·
                          ${X5(this.hass,L,o)}
                        </li>
                      `)}
                </ul>
              `:x}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${d2({[C]:L.config})}</pre>
          ${Object.keys(t).length?p`<h3>${this._text("measured")}</h3>
                  <pre>${d2(t)}</pre>`:x}
        </details>
      </section>
    `}};Z1.styles=[B,w1,b1],m([s({attribute:!1})],Z1.prototype,"hass",2),m([s({attribute:!1})],Z1.prototype,"node",2),m([s({attribute:!1})],Z1.prototype,"run",2),m([s({attribute:!1})],Z1.prototype,"nodeId",2),Z1=m([g("flow-details")],Z1);var I4={shows:({node:V})=>V!==void 0,render:({hass:V,flow:H,runs:C,node:L})=>p`
    <flow-details
      .hass=${V}
      .nodeId=${L}
      .node=${H.nodes[L]}
      .run=${C.chosen}
    >
    </flow-details>
  `};var z4={shows:V=>!!V.error,render:V=>p`<section class="card error" role="alert">${V.error}</section>`};var o1=class extends S{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,L={}){return l(this.hass.language,C,L)}_tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>b(this.flow.nodes[C]).starts)}_startChosen(C){this._start=C.target.value}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,L=this.hass.states[C.entity_id]?.state,e=this._starts;return p`
      <section class="card">
        <div class="start">
          ${e.length>1?p`
                  <select
                    aria-label=${this._text("start_from")}
                    @change=${this._startChosen}
                  >
                    ${e.map(r=>p`
                        <option value=${r} ?selected=${r===this._start}>
                          ${C1(r,C.nodes[r])}
                        </option>
                      `)}
                  </select>
                `:x}
          <button
            class="main"
            ?disabled=${L==="unavailable"}
            @click=${this._go}
          >
            ${y(Y1)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
        ${this.runs.length?p`
                <div class="runs">
                  ${this.runs.map(r=>this._runRow(r))}
                </div>
                <p class="hint">
                  ${this._text(this.picked?"runs_help":"pick_node")}
                </p>
              `:p`<p class="hint">${this._text("no_runs")}</p>`}
      </section>
    `}_runRow(C){let L=()=>this._tell("run-chosen",C);return p`
      <button
        class="run"
        aria-pressed=${C===this.chosen?"true":"false"}
        @click=${L}
      >
        <span class="outcome-${C.outcome}"
          >${y(J1[C.outcome])}</span
        >
        <span class="when">${X(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${Y5(this.hass,C)?p`· ${Y5(this.hass,C)}`:x}
        </span>
        ${C.error?p`<span class="error">${$(C.error,this.hass)}</span>`:x}
      </button>
    `}};o1.styles=[B,w1,b1],m([s({attribute:!1})],o1.prototype,"hass",2),m([s({attribute:!1})],o1.prototype,"flow",2),m([s({attribute:!1})],o1.prototype,"runs",2),m([s({attribute:!1})],o1.prototype,"chosen",2),m([s({type:Boolean})],o1.prototype,"picked",2),m([f()],o1.prototype,"_start",2),o1=m([g("flow-runs")],o1);var U4={render:V=>{let H=L=>V.runs.choose(L.detail),C=()=>V.runs.chooseLatest();return p`
      <flow-runs
        .hass=${V.hass}
        .flow=${V.flow}
        .runs=${V.runs.all}
        .chosen=${V.runs.chosen}
        .picked=${V.node!==void 0}
        @run-chosen=${H}
        @started=${C}
      ></flow-runs>
    `}};var G4=[z4,I4,U4];var w6=1e3,y5=class{constructor(H){this.all=[];this.choice="latest";this.flowId="";this.changed=H}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(H=>H.run_id===this.choice)}get running(){return this.all.some(H=>!H.finished)}choose(H){let C=H===this.all[0];this.choice=H===this.chosen?"none":C?"latest":H.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(H){this.flowId=H,this.all=[],this.chooseLatest()}start(H){this.hass=H,this.unsubscribe=H.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this._soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(H=>H()).catch(()=>{}),this.unsubscribe=void 0}async load(H=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let L=await H.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=L,this.changed()}catch(L){T(`no runs of "${C}"`,L);return}this.unsubscribe&&this.running&&this._soon(w6)}}_soon(H=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},H)}};var p1={new:"-/new",import:"-/import",together:"-/together"},p2=(V,H)=>[V,p1.together,...H.map(encodeURIComponent)].join("/");function w5(V){let H=`/${p1.together}`;if(V!==H&&!V.startsWith(`${H}/`))return;let C=V.slice(H.length).split("/").filter(Boolean);return[...new Set(C.map(decodeURIComponent))]}var K=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._selected=[];this._changes=0;this._session=new O5(()=>this._changes++);this._runs=new y5(()=>this._changes++);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let L=C.get("hass"),e=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(r=>r.config.entity_id??[])];return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||L.locale!==this.hass.locale||e.some(r=>L.states[r]!==this.hass.states[r])}willUpdate(C){let L=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._selected=[],L.close(),this.flow.flow_id||L.create(this.flow,this._text("new_flow"),this.narrow?null:{})),L.close(!0),this._runs.load(this.hass));let{nodes:e}=L.draft??this.flow,r=this._selected.filter(M=>e[M]);this._selected=L.draft?r:r.slice(0,1)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():R(this.base)}async _save(){let C=this.narrow?this._session.draft.layout:this._canvas.places,L=await this._session.save(this.hass,C);L&&R(`${this.base}/${encodeURIComponent(L)}`,!0)}async _delete(){await this._session.remove(this.hass)&&R(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _select(C){this._selected=C,await this.updateComplete,await this._canvas.updateComplete;let L=this._selected.at(-1);L&&this._canvas.show(L)}async _addWith(C){await this._adder.open(C)||this._session.set({error:this._text("edit_no_settings")})}_added(C){E2(this._editContext(this._session.draft),C.detail)}_link(C,L){this._session.change(E4(this._session.draft,C,L))}_editContext(C){return{hass:this.hass,session:this._session,draft:C,flow:this.flow,running:this._runs.running,narrow:this.narrow,selected:this._selected,select:L=>{this._select(L)},addWith:L=>{this._addWith(L)},arrange:()=>{this._arrange()},leave:()=>this._leave(),remove:()=>{this._delete()},notify:L=>$4(this,L),text:(L,e)=>this._text(L,e)}}get _viewContext(){return{hass:this.hass,flow:this.flow,runs:this._runs,node:this._selected[0],error:this._session.error,edit:()=>this._edit(),together:()=>R(p2(this.base,[this.flow.flow_id]))}}_nodeSelected(C){this._selected=C.detail}_nodeChanged({detail:C}){let L=this._editContext(this._session.draft);S5(L,C.id,[C.config])}_nodesMoved({detail:C}){let{draft:L}=this._session;this._session.change(t3(L,C),`move ${Object.keys(C)}`)}_connected(C){this._link(C.detail,!0)}_disconnected(C){this._link(C.detail,!1)}_back(){R(this.base)}render(){let{draft:C}=this._session,L=C&&this._editContext(C);return p`
      <header>${C?this._editHeader(C):this._viewHeader()}</header>
      <main>
        <div class="drawing">
          <flow-canvas
            .editing=${!!C}
            .hass=${this.hass}
            .flow=${C??this.flow}
            .run=${C?void 0:this._runs.chosen}
            .selected=${this._selected}
            .narrow=${this.narrow}
            @node-selected=${this._nodeSelected}
            @nodes-moved=${this._nodesMoved}
            @node-changed=${this._nodeChanged}
            @connected=${this._connected}
            @disconnected=${this._disconnected}
          ></flow-canvas>
          ${L?p`
                  <div class="toolbar card">
                    <flow-actions
                      .language=${this.hass.language}
                      .groups=${s4}
                      .context=${L}
                      .disabled=${this._session.saving}
                    ></flow-actions>
                  </div>
                `:x}
        </div>
        <aside class=${C?"wide":""}>
          ${L?p`
                  <flow-cards
                    .cards=${F4}
                    .context=${L}
                  ></flow-cards>
                  <flow-adder
                    .hass=${this.hass}
                    .narrow=${this.narrow}
                    @configs=${this._added}
                  ></flow-adder>
                `:p`<flow-cards
                  .cards=${G4}
                  .context=${this._viewContext}
                ></flow-cards>`}
        </aside>
      </main>
    `}_editHeader(C){let{saving:L}=this._session;return p`
      <button
        class="round"
        title=${this._text("cancel")}
        aria-label=${this._text("cancel")}
        ?disabled=${L}
        @click=${this._cancel}
      >
        ${y(g1)}
      </button>
      <h1>${this._text("edit_title",{name:C.alias})}</h1>
      <button
        class="main"
        ?disabled=${L||this._session.outdated(this.flow)}
        @click=${this._save}
      >
        ${this._text("save")}
      </button>
    `}_viewHeader(){let C=this.flow;return p`
      <button
        class="round"
        title=${this._text("back")}
        aria-label=${this._text("back")}
        @click=${this._back}
      >
        ${y(q1)}
      </button>
      <h1>${C.alias}</h1>
      <flow-actions
        .language=${this.hass.language}
        .groups=${W4}
        .context=${this._viewContext}
      ></flow-actions>
      ${n2(this.hass,C)}
    `}};K.styles=[B,w1,w`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            )
        );
      }
      header {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: var(--header-height, 56px);
        padding: 0 16px 0 4px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      h1 {
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        flex: 1;
        display: flex;
        min-height: 0;
      }
      .drawing {
        position: relative;
        display: flex;
        flex: 1;
        min-width: 0;
      }
      flow-canvas {
        flex: 1;
        min-width: 0;
      }
      /* On top of the drawing. */
      .toolbar {
        position: absolute;
        top: 12px;
        left: 50%;
        width: max-content;
        max-width: calc(100% - 24px);
        padding: 4px;
        transform: translateX(-50%);
        --action-size: 36px;
      }
      .toolbar flow-actions {
        flex-wrap: wrap;
        justify-content: center;
      }
      /* No room to lose here, so it is above the drawing, and scrolls. */
      :host([narrow]) .drawing {
        flex-direction: column;
      }
      :host([narrow]) .toolbar {
        position: static;
        order: -1;
        flex: none;
        width: auto;
        max-width: none;
        padding: 0 4px;
        overflow-x: auto;
        border-width: 0 0 1px;
        border-radius: 0;
        transform: none;
        scrollbar-width: none;
        --action-size: 44px;
      }
      :host([narrow]) .toolbar flow-actions {
        flex-wrap: nowrap;
        justify-content: start;
        width: max-content;
      }
      aside {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 340px;
        padding: 12px;
        overflow-y: auto;
        border-left: 1px solid var(--line);
        background: var(--primary-background-color, #fafafa);
      }
      /* The settings of Home Assistant need more room. */
      aside.wide {
        width: 420px;
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) .drawing {
        flex: 3;
        min-height: 0;
      }
      :host([narrow]) aside,
      :host([narrow]) aside.wide {
        flex: 2;
        width: auto;
        min-height: 0;
        border-left: none;
        border-top: 1px solid var(--line);
      }
      header .main {
        flex: none;
        padding: 0 20px;
      }
    `],m([s({attribute:!1})],K.prototype,"hass",2),m([s({attribute:!1})],K.prototype,"flow",2),m([s()],K.prototype,"base",2),m([s({type:Boolean,reflect:!0})],K.prototype,"narrow",2),m([f()],K.prototype,"_selected",2),m([f()],K.prototype,"_changes",2),m([r1("flow-canvas")],K.prototype,"_canvas",2),m([r1("flow-adder")],K.prototype,"_adder",2),K=m([g("flow-view")],K);var b6={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},Q4=V=>V===`/${p1.new}`,K4={shows:({path:V,flow:H})=>Q4(V)||!!H,render:({hass:V,base:H,narrow:C,path:L,flow:e})=>p`
    <flow-view
      .hass=${V}
      .flow=${Q4(L)?b6:e}
      .base=${H}
      .narrow=${C}
    ></flow-view>
  `};var G=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){return C.size===1&&C.has("hass")&&this.hasUpdated?C.get("hass").localize!==this.hass.localize:!0}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){T("no automations",C),this._error=$(C,this.hass)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let L=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let e={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:L.nodes,layout:null,last_run:null};this._preview={flow:e,yaml:L.yaml}}catch(L){T("cannot convert",L),this._chosen===C&&(this._error=$(L,this.hass))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});R(`${this.base}/${encodeURIComponent(C)}`)}catch(C){T("cannot add the flow",C),this._error=$(C,this.hass)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):R(this.base)}render(){return p`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${y(q1)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,L=this._search.trim().toLowerCase(),e=C?.filter(r=>r.name.toLowerCase().includes(L));return p`
      <main class="list">
        ${this._error?p`<p class="error" role="alert">
                ${this._text("convert_failed",{error:this._error})}
              </p>`:x}
        ${C?C.length?p`
                  <p>${this._text("convert_help")}</p>
                  <input
                    type="search"
                    .value=${this._search}
                    placeholder=${this._text("convert_search")}
                    aria-label=${this._text("convert_search")}
                    @input=${this._searched}
                  />
                  ${e.length?p`<div class="card">
                          ${e.map(r=>this._row(r))}
                        </div>`:p`<p>${this._text("convert_nothing")}</p>`}
                `:p`<p>${this._text("convert_none")}</p>`:p`<p>${this._error?x:this._text("loading")}</p>`}
      </main>
    `}_searched(C){this._search=C.target.value}_row(C){let L=()=>this._choose(C);return p`
      <button class="row" ?disabled=${!!C.problem} @click=${L}>
        <span>${C.name}</span>
        ${C.problem?p`<small
                >${this._text("convert_cannot",{error:$(C.problem,this.hass)})}</small
              >`:x}
      </button>
    `}_renderChosen(){let C=this._preview;return p`
      ${C?p`
              <flow-canvas
                .hass=${this.hass}
                .flow=${C.flow}
                .narrow=${this.narrow}
              ></flow-canvas>
            `:p`<div class="space">
              ${this._error?x:this._text("loading")}
            </div>`}
      <footer>
        ${this._error?p`<p class="error" role="alert">
                ${this._text("convert_failed",{error:this._error})}
              </p>`:x}
        <p>${this._text("convert_warning")}</p>
        <button
          class="main"
          ?disabled=${!C||this._busy}
          @click=${this._add}
        >
          ${this._text("convert_add")}
        </button>
        ${C?p`
                <details>
                  <summary>YAML</summary>
                  <pre>${C.yaml}</pre>
                </details>
              `:x}
      </footer>
    `}};G.styles=[B,w`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            )
        );
        background: var(--primary-background-color, #fafafa);
      }
      header {
        display: flex;
        flex: none;
        align-items: center;
        gap: 8px;
        min-height: var(--header-height, 56px);
        padding: 0 16px 0 4px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      h1 {
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 20px;
        font-weight: 400;
      }
      .list {
        flex: 1;
        width: 100%;
        max-width: 760px;
        margin: 0 auto;
        padding: 8px 16px 16px;
        overflow-y: auto;
      }
      input {
        width: 100%;
        min-height: 44px;
        margin: 4px 0 12px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--card);
        color: inherit;
        font: inherit;
        font-size: 16px;
      }
      .card {
        overflow: hidden;
      }
      .row {
        display: block;
        width: 100%;
        min-height: 52px;
        padding: 10px 16px;
        border: none;
        background: none;
        font-size: 16px;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .row + .row {
        border-top: 1px solid var(--line);
      }
      .row:hover:enabled {
        background: color-mix(in srgb, var(--quiet) 8%, transparent);
      }
      .row:disabled {
        cursor: default;
        color: var(--quiet);
      }
      small {
        display: block;
        font-size: 13px;
      }
      flow-canvas,
      .space {
        flex: 1;
        min-height: 0;
      }
      .space {
        display: grid;
        place-items: center;
      }
      footer {
        flex: none;
        max-height: 50%;
        padding: 12px 16px;
        overflow-y: auto;
        border-top: 1px solid var(--line);
        background: var(--card);
      }
      p {
        margin: 4px 0 12px;
      }
      .error {
        color: var(--bad);
        overflow-wrap: anywhere;
      }
      .main {
        min-height: 44px;
        padding: 0 24px;
        border: none;
        border-radius: 22px;
        background: var(--busy);
        color: var(--text-primary-color, #fff);
        font-weight: 500;
      }
      .main:disabled {
        opacity: 0.4;
        cursor: default;
      }
      summary {
        display: flex;
        align-items: center;
        min-height: 44px;
        color: var(--busy);
        cursor: pointer;
      }
      pre {
        margin: 0;
        padding: 8px;
        overflow: auto;
        border-radius: 8px;
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
        font-size: 12px;
      }
    `],m([s({attribute:!1})],G.prototype,"hass",2),m([s()],G.prototype,"base",2),m([s({type:Boolean,reflect:!0})],G.prototype,"narrow",2),m([f()],G.prototype,"_automations",2),m([f()],G.prototype,"_search",2),m([f()],G.prototype,"_chosen",2),m([f()],G.prototype,"_preview",2),m([f()],G.prototype,"_error",2),m([f()],G.prototype,"_busy",2),G=m([g("flow-import")],G);var j4={shows:({path:V})=>V===`/${p1.import}`,render:({hass:V,base:H,narrow:C})=>p`<flow-import
      .hass=${V}
      .base=${H}
      .narrow=${C}
    ></flow-import>`};var q4={label:"convert",icon:J3,run:({base:V})=>R(`${V}/${p1.import}`)};var Y4={label:"new_flow",icon:O1,run:({base:V})=>R(`${V}/${p1.new}`)};var X4={label:"open_together",icon:J2,count:({ticked:V})=>V.length,run:({base:V,ticked:H})=>R(p2(V,H))};var J4={label:"reload",icon:o0,run:({hass:V})=>{V.callService("flow","reload")}};var C9=[[X4],[Y4,q4,J4]];var j=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1;this.ticked=[]}_text(C,L={}){return l(this.hass.language,C,L)}_menu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){return p`
      <header>
        <button class="round menu" aria-label="Menu" @click=${this._menu}>
          ${y(L0)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions
          .language=${this.hass.language}
          .groups=${C9}
          .context=${this}
        >
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return p`<p class="message">
        ${this._text("load_failed",{error:this.error})}
      </p>`;if(!this.data||this.searching)return p`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:L}=this.data;return p`
      ${this.gone?p`<p class="message">${this._text("gone")}</p>`:x}
      ${L.map(e=>p`
          <div class="card problem" role="alert">
            <span class="outcome-error">${y(q2)}</span>
            <div>
              <strong>${this._text("problem",{name:e.name})}</strong>
              <div>${$(e.error,this.hass)}</div>
            </div>
          </div>
        `)}
      ${C.length?p`<div class="card list">
              ${C.map(e=>this._row(e))}
            </div>`:p`
              <div class="empty">
                ${y(N5)}
                <h2>${this._text("no_flows")}</h2>
                <p>${this._text("no_flows_help")}</p>
              </div>
            `}
    `}_row(C){let L=`${this.base}/${encodeURIComponent(C.flow_id)}`,e=this.hass.states[C.entity_id]?.state,r=C.last_run,M=a=>{a.ctrlKey||a.metaKey||a.shiftKey||(a.preventDefault(),R(L))},t=a=>{let A=this.ticked.filter(n=>n!==C.flow_id),{checked:i}=a.target;this.ticked=i?[...A,C.flow_id]:A},o=this._text("tick",{name:C.alias});return p`
      <div class="row">
        <label class="tick" title=${o}>
          <input
            type="checkbox"
            .checked=${this.ticked.includes(C.flow_id)}
            aria-label=${o}
            @change=${t}
          />
        </label>
        <a href=${L} @click=${M}>
          <span class="outcome-${r?.outcome??"no"}">
            ${y(r?J1[r.outcome]:N5)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${e==="unavailable"?`${this._text("unavailable")} \xB7 `:x}
              ${r?`${this._text(`run_${r.outcome}`)} \xB7 ${X(this.hass,r.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${y(N3)}
        </a>
        ${n2(this.hass,C)}
      </div>
    `}};j.styles=[B,w`
      :host {
        display: block;
      }
      header {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        min-height: var(--header-height, 56px);
        padding: 0 8px 0 16px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      .menu {
        display: none;
      }
      :host([narrow]) .menu {
        display: grid;
      }
      :host([narrow]) header {
        padding-left: 4px;
      }
      h1 {
        flex: 1;
        margin: 0;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        max-width: 760px;
        margin: 0 auto;
        padding: 16px;
      }
      .message {
        margin: 0 0 16px;
        text-align: center;
      }
      .problem {
        display: flex;
        gap: 12px;
        margin-bottom: 12px;
        padding: 12px 16px;
        overflow-wrap: anywhere;
      }
      .list {
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        padding-right: 16px;
      }
      .row + .row {
        border-top: 1px solid var(--line);
      }
      a {
        display: flex;
        flex: 1;
        align-items: center;
        gap: 16px;
        min-width: 0;
        padding: 12px 8px 12px 4px;
        color: inherit;
        text-decoration: none;
      }
      .tick {
        display: grid;
        place-items: center;
        flex: none;
        width: 48px;
        min-height: 48px;
        cursor: pointer;
      }
      .tick input {
        width: 18px;
        height: 18px;
        accent-color: var(--busy);
      }
      a:hover {
        background: color-mix(in srgb, var(--quiet) 8%, transparent);
      }
      a > span:first-child {
        display: grid;
      }
      a > .icon {
        color: var(--quiet);
      }
      .words {
        flex: 1;
        min-width: 0;
      }
      .name,
      .sub {
        display: block;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .name {
        font-size: 16px;
      }
      .sub {
        color: var(--quiet);
      }
      .empty {
        padding: 48px 16px;
        text-align: center;
        color: var(--quiet);
      }
      .empty .icon {
        width: 48px;
        height: 48px;
      }
      h2 {
        margin: 8px 0;
        color: var(--primary-text-color, #212121);
        font-size: 18px;
        font-weight: 500;
      }
    `],m([s({attribute:!1})],j.prototype,"hass",2),m([s({attribute:!1})],j.prototype,"data",2),m([s()],j.prototype,"error",2),m([s()],j.prototype,"base",2),m([s({type:Boolean,reflect:!0})],j.prototype,"narrow",2),m([s({type:Boolean})],j.prototype,"searching",2),m([s({type:Boolean})],j.prototype,"gone",2),m([f()],j.prototype,"ticked",2),j=m([g("flow-list")],j);var H9={shows:()=>!0,render:({hass:V,data:H,error:C,base:L,narrow:e,searching:r,gone:M})=>p`
    <flow-list
      .hass=${V}
      .data=${H}
      .error=${C}
      .base=${L}
      .narrow=${e}
      .searching=${r}
      .gone=${M}
    ></flow-list>
  `};var k6=60,a3=24,_6=40,P6=360,V9=(V,H)=>`${V}/${H}`;function L9(V){let H=V.lastIndexOf("/");return{flow:V.slice(0,H),node:V.slice(H+1)}}function A3(V){let H={};for(let C of V)for(let[L,e]of Object.entries(C.nodes)){let r={...e.config,alias:C1(L,e)};H[V9(C.flow_id,L)]={...e,config:r}}return{flow_id:V.map(C=>C.flow_id).join(" "),entity_id:"",alias:"",description:null,mode:"",nodes:H,layout:null,last_run:null}}function e9(V,H,C){let L={width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}},e=[];for(let{flow_id:r,nodes:M,layout:t}of V){let o=e.length?L.height+_6:0,a={x:a3,y:o+k6},A=T2(M,H,C,t,a),i=n=>V9(r,n);for(let[n,d]of A.nodes)L.nodes.set(i(n),d);for(let n of A.links)L.links.push({...n,from:i(n.from),to:i(n.to)});for(let n of A.exits)L.exits.push({...n,from:i(n.from)});L.width=Math.max(L.width,A.width+a3,P6),L.height=A.height+a3,e.push({id:r,x:0,y:o,width:0,height:L.height-o})}return L.frames=e.map(r=>({...r,width:L.width})),L}function r9(V,H,C,L){let e=H.alias,r=(M,t,o)=>p`
    <button class="round" title=${t} aria-label=${t} @click=${o}>
      ${y(M)}
    </button>
  `;return p`
    <header>
      <h2 title=${e}>${e}</h2>
      ${n2(V,H)}
      ${r(F3,l(V.language,"together_open",{name:e}),C)}
      ${r(g1,l(V.language,"together_remove",{name:e}),L)}
    </header>
  `}var H1=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.flows=[];this.path="";this._search="";this._shown=[];this._merged=A3([]);this._draw=(C,L)=>e9(this._shown,D,L);this._head=({id:C})=>{let L=this._shown.find(M=>M.flow_id===C);if(!L)return x;let e=()=>R(`${this.base}/${encodeURIComponent(C)}`),r=()=>this._show(this._ids.filter(M=>M!==C));return r9(this.hass,L,e,r)}}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){let L=C.get("hass");return C.size>1||!L||L.localize!==this.hass.localize||L.language!==this.hass.language||this._shown.some(({entity_id:e})=>L.states[e]!==this.hass.states[e])}willUpdate(C){if(!C.has("flows")&&!C.has("path"))return;let L=this._shown;this._shown=(w5(this.path)??[]).flatMap(r=>this.flows.find(M=>M.flow_id===r)??[]),L.length===this._shown.length&&this._shown.every(({flow_id:r,nodes:M,layout:t},o)=>r===L[o].flow_id&&M===L[o].nodes&&JSON.stringify(t)===JSON.stringify(L[o].layout))||(this._merged=A3(this._shown)),this._node&&!this._merged.nodes[this._node]&&(this._node=void 0)}_show(C){R(p2(this.base,C))}get _ids(){return this._shown.map(C=>C.flow_id)}_back(){R(this.base)}_nodeSelected(C){this._node=C.detail[0]}_searched(C){this._search=C.target.value}render(){return p`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${y(q1)}
        </button>
        <h1>${this._text("together")}</h1>
      </header>
      <main>
        <flow-canvas
          .hass=${this.hass}
          .flow=${this._merged}
          .draw=${this._draw}
          .head=${this._head}
          .selected=${this._node?[this._node]:[]}
          .narrow=${this.narrow}
          @node-selected=${this._nodeSelected}
        ></flow-canvas>
        <aside>${this._details()} ${this._picker()}</aside>
      </main>
    `}_details(){if(!this._node)return x;let{flow:C,node:L}=L9(this._node),e=this._shown.find(r=>r.flow_id===C);return p`
      <flow-details
        .hass=${this.hass}
        .nodeId=${L}
        .node=${e.nodes[L]}
      ></flow-details>
    `}_picker(){let C=this._search.trim().toLowerCase(),L=this.flows.filter(r=>!this._shown.includes(r)),e=L.filter(({alias:r})=>r.toLowerCase().includes(C));return p`
      <section class="card">
        <h2>${this._text("together_add")}</h2>
        ${L.length?p`
                <input
                  type="search"
                  .value=${this._search}
                  placeholder=${this._text("together_search")}
                  aria-label=${this._text("together_search")}
                  @input=${this._searched}
                />
              `:p`<p class="hint">${this._text("together_all")}</p>`}
        ${e.map(r=>this._option(r))}
        ${L.length&&!e.length?p`<p class="hint">${this._text("together_nothing")}</p>`:x}
      </section>
    `}_option({flow_id:C,alias:L}){return p`
      <button class="option" @click=${()=>this._show([...this._ids,C])}>
        ${y(O1)} <span>${L}</span>
      </button>
    `}};H1.styles=[B,b1,w`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            )
        );
      }
      header {
        display: flex;
        flex: none;
        align-items: center;
        gap: 8px;
        min-height: var(--header-height, 56px);
        padding: 0 16px 0 4px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        display: flex;
        flex: 1;
        min-height: 0;
      }
      flow-canvas {
        flex: 1;
        min-width: 0;
      }
      aside {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 340px;
        padding: 12px;
        overflow-y: auto;
        border-left: 1px solid var(--line);
        background: var(--primary-background-color, #fafafa);
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) flow-canvas {
        flex: 3;
        min-height: 0;
      }
      :host([narrow]) aside {
        flex: 2;
        width: auto;
        min-height: 0;
        border-top: 1px solid var(--line);
        border-left: none;
      }
      input {
        width: 100%;
        min-height: 44px;
        margin: 4px 0 8px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--card);
        color: inherit;
        font: inherit;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 4px 8px;
        border: none;
        border-radius: 8px;
        background: none;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .option:hover {
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
      }
      .option .icon {
        color: var(--busy);
      }
    `],m([s({attribute:!1})],H1.prototype,"hass",2),m([s()],H1.prototype,"base",2),m([s({type:Boolean,reflect:!0})],H1.prototype,"narrow",2),m([s({attribute:!1})],H1.prototype,"flows",2),m([s()],H1.prototype,"path",2),m([f()],H1.prototype,"_search",2),m([f()],H1.prototype,"_node",2),H1=m([g("flow-together")],H1);var M9={shows:({path:V,data:H})=>!!(H&&w5(V)),render:({hass:V,base:H,narrow:C,path:L,data:e})=>p`
    <flow-together
      .hass=${V}
      .base=${H}
      .narrow=${C}
      .flows=${e.flows}
      .path=${L}
    ></flow-together>
  `};var t9=[j4,M9,K4,H9];var i1=class extends S{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(L=>L()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){$0(()=>!!this.hass.debugConnection),this._connect()}_connect(){let{connection:C}=this.hass,L=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(L,"flows_reloaded"),C.subscribeMessage(L,{type:"flow/subscribe"}),...N0(this.hass)],this.hass.loadBackendTranslation?.("exceptions");for(let e of["services","triggers","conditions","device_automation","selector"])this.hass.loadBackendTranslation?.(e);this._load()}_changed(C,L){return C.states[L.entity_id]!==this.hass.states[L.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let L=C.get("hass");return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||!this._data||this._data.flows.some(e=>this._changed(L,e))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),L=new Map(this._data?.flows.map(e=>[e.flow_id,e]));for(let e of C.flows){let r=L.get(e.flow_id);r&&JSON.stringify(r.nodes)===JSON.stringify(e.nodes)&&(e.nodes=r.nodes)}this._data=C,this._error=void 0}catch(C){T("the flows cannot be loaded",C),this._error=$(C,this.hass)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(L=>L.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(T(`there is no flow "${C}"`),this._gone=C)})}render(){let C=this._open,L={hass:this.hass,narrow:this.narrow,base:this._base,path:this.route?.path??"",flow:this._find(C),data:this._data,error:this._error,searching:!!C&&C!==this._gone,gone:!!C&&C===this._gone};return t9.find(e=>e.shows(L)).render(L)}};i1.styles=w`
    :host {
      display: block;
      height: calc(
        100dvh - var(--safe-area-inset-top, 0px) - var(
            --safe-area-inset-bottom,
            0px
          )
      );
      overflow: auto;
      background: var(--primary-background-color, #fafafa);
    }
  `,m([s({attribute:!1})],i1.prototype,"hass",2),m([s({type:Boolean,reflect:!0})],i1.prototype,"narrow",2),m([s({attribute:!1})],i1.prototype,"route",2),m([f()],i1.prototype,"_data",2),m([f()],i1.prototype,"_error",2),m([f()],i1.prototype,"_gone",2),i1=m([g("flow-panel")],i1);export{i1 as FlowPanel};
