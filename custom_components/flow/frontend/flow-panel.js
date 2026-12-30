// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var g9=Object.defineProperty;var O9=Object.getOwnPropertyDescriptor;var n=(V,H,C,L)=>{for(var e=L>1?void 0:L?O9(H,C):H,r=V.length-1,M;r>=0;r--)(M=V[r])&&(e=(L?M(H,C,e):M(e))||e);return L&&e&&g9(H,C,e),e};var I2=globalThis,z2=I2.ShadowRoot&&(I2.ShadyCSS===void 0||I2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,N5=Symbol(),h3=new WeakMap,c2=class{constructor(H,C,L){if(this._$cssResult$=!0,L!==N5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(z2&&H===void 0){let L=C!==void 0&&C.length===1;L&&(H=h3.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&h3.set(C,H))}return H}toString(){return this.cssText}},f3=V=>new c2(typeof V=="string"?V:V+"",void 0,N5),O=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((L,e,r)=>L+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+V[r+1],V[0]);return new c2(C,V,N5)},g3=(V,H)=>{if(z2)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let L=document.createElement("style"),e=I2.litNonce;e!==void 0&&L.setAttribute("nonce",e),L.textContent=C.cssText,V.appendChild(L)}},W5=z2?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let L of H.cssRules)C+=L.cssText;return f3(C)})(V):V;var{is:y9,defineProperty:w9,getOwnPropertyDescriptor:b9,getOwnPropertyNames:k9,getOwnPropertySymbols:_9,getPrototypeOf:P9}=Object,U2=globalThis,O3=U2.trustedTypes,B9=O3?O3.emptyScript:"",T9=U2.reactiveElementPolyfillSupport,Z2=(V,H)=>V,S2={toAttribute(V,H){switch(H){case Boolean:V=V?B9:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},G2=(V,H)=>!y9(V,H),y3={attribute:!0,type:String,converter:S2,reflect:!1,useDefault:!1,hasChanged:G2};Symbol.metadata??=Symbol("metadata"),U2.litPropertyMetadata??=new WeakMap;var c1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=y3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let L=Symbol(),e=this.getPropertyDescriptor(H,L,C);e!==void 0&&w9(this.prototype,H,e)}}static getPropertyDescriptor(H,C,L){let{get:e,set:r}=b9(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:e,set(M){let t=e?.call(this);r?.call(this,M),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??y3}static _$Ei(){if(this.hasOwnProperty(Z2("elementProperties")))return;let H=P9(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(Z2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Z2("properties"))){let C=this.properties,L=[...k9(C),..._9(C)];for(let e of L)this.createProperty(e,C[e])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[L,e]of C)this.elementProperties.set(L,e)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let e=this._$Eu(C,L);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let e of L)C.unshift(W5(e))}else H!==void 0&&C.push(W5(H));return C}static _$Eu(H,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return g3(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,L){this._$AK(H,L)}_$ET(H,C){let L=this.constructor.elementProperties.get(H),e=this.constructor._$Eu(H,L);if(e!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:S2).toAttribute(C,L.type);this._$Em=H,r==null?this.removeAttribute(e):this.setAttribute(e,r),this._$Em=null}}_$AK(H,C){let L=this.constructor,e=L._$Eh.get(H);if(e!==void 0&&this._$Em!==e){let r=L.getPropertyOptions(e),M=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:S2;this._$Em=e;let t=M.fromAttribute(C,r.type);this[e]=t??this._$Ej?.get(e)??t,this._$Em=null}}requestUpdate(H,C,L,e=!1,r){if(H!==void 0){let M=this.constructor;if(e===!1&&(r=this[H]),L??=M.getPropertyOptions(H),!((L.hasChanged??G2)(r,C)||L.useDefault&&L.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,L))))return;this.C(H,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:L,reflect:e,wrapped:r},M){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),r!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(C=void 0),this._$AL.set(H,C)),e===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,r]of this._$Ep)this[e]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[e,r]of L){let{wrapped:M}=r,t=this[e];M!==!0||this._$AL.has(e)||t===void 0||this.C(e,void 0,r,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};c1.elementStyles=[],c1.shadowRootOptions={mode:"open"},c1[Z2("elementProperties")]=new Map,c1[Z2("finalized")]=new Map,T9?.({ReactiveElement:c1}),(U2.reactiveElementVersions??=[]).push("2.1.2");var z5=globalThis,w3=V=>V,Q2=z5.trustedTypes,b3=Q2?Q2.createPolicy("lit-html",{createHTML:V=>V}):void 0,U5="$lit$",Z1=`lit$${Math.random().toFixed(9).slice(2)}$`,G5="?"+Z1,R9=`<${G5}>`,z1=document,f2=()=>z1.createComment(""),g2=V=>V===null||typeof V!="object"&&typeof V!="function",Q5=Array.isArray,R3=V=>Q5(V)||typeof V?.[Symbol.iterator]=="function",I5=`[ 	
\f\r]`,h2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k3=/-->/g,_3=/>/g,W1=RegExp(`>|${I5}(?:([^\\s"'>=/]+)(${I5}*=${I5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),P3=/'/g,B3=/"/g,E3=/^(?:script|style|textarea|title)$/i,j5=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),d=j5(1),t1=j5(2),r8=j5(3),V1=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),T3=new WeakMap,I1=z1.createTreeWalker(z1,129);function $3(V,H){if(!Q5(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return b3!==void 0?b3.createHTML(H):H}var F3=(V,H)=>{let C=V.length-1,L=[],e,r=H===2?"<svg>":H===3?"<math>":"",M=h2;for(let t=0;t<C;t++){let o=V[t],i,a,A=-1,m=0;for(;m<o.length&&(M.lastIndex=m,a=M.exec(o),a!==null);)m=M.lastIndex,M===h2?a[1]==="!--"?M=k3:a[1]!==void 0?M=_3:a[2]!==void 0?(E3.test(a[2])&&(e=RegExp("</"+a[2],"g")),M=W1):a[3]!==void 0&&(M=W1):M===W1?a[0]===">"?(M=e??h2,A=-1):a[1]===void 0?A=-2:(A=M.lastIndex-a[2].length,i=a[1],M=a[3]===void 0?W1:a[3]==='"'?B3:P3):M===B3||M===P3?M=W1:M===k3||M===_3?M=h2:(M=W1,e=void 0);let p=M===W1&&V[t+1].startsWith("/>")?" ":"";r+=M===h2?o+R9:A>=0?(L.push(i),o.slice(0,A)+U5+o.slice(A)+Z1+p):o+Z1+(A===-2?t:p)}return[$3(V,r+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},O2=class V{constructor({strings:H,_$litType$:C},L){let e;this.parts=[];let r=0,M=0,t=H.length-1,o=this.parts,[i,a]=F3(H,C);if(this.el=V.createElement(i,L),I1.currentNode=this.el.content,C===2||C===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(e=I1.nextNode())!==null&&o.length<t;){if(e.nodeType===1){if(e.hasAttributes())for(let A of e.getAttributeNames())if(A.endsWith(U5)){let m=a[M++],p=e.getAttribute(A).split(Z1),u=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:u[2],strings:p,ctor:u[1]==="."?K2:u[1]==="?"?q2:u[1]==="@"?Y2:G1}),e.removeAttribute(A)}else A.startsWith(Z1)&&(o.push({type:6,index:r}),e.removeAttribute(A));if(E3.test(e.tagName)){let A=e.textContent.split(Z1),m=A.length-1;if(m>0){e.textContent=Q2?Q2.emptyScript:"";for(let p=0;p<m;p++)e.append(A[p],f2()),I1.nextNode(),o.push({type:2,index:++r});e.append(A[m],f2())}}}else if(e.nodeType===8)if(e.data===G5)o.push({type:2,index:r});else{let A=-1;for(;(A=e.data.indexOf(Z1,A+1))!==-1;)o.push({type:7,index:r}),A+=Z1.length-1}r++}}static createElement(H,C){let L=z1.createElement("template");return L.innerHTML=H,L}};function U1(V,H,C=V,L){if(H===V1)return H;let e=L!==void 0?C._$Co?.[L]:C._$Cl,r=g2(H)?void 0:H._$litDirective$;return e?.constructor!==r&&(e?._$AO?.(!1),r===void 0?e=void 0:(e=new r(V),e._$AT(V,C,L)),L!==void 0?(C._$Co??=[])[L]=e:C._$Cl=e),e!==void 0&&(H=U1(V,e._$AS(V,H.values),e,L)),H}var j2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:L}=this._$AD,e=(H?.creationScope??z1).importNode(C,!0);I1.currentNode=e;let r=I1.nextNode(),M=0,t=0,o=L[0];for(;o!==void 0;){if(M===o.index){let i;o.type===2?i=new X1(r,r.nextSibling,this,H):o.type===1?i=new o.ctor(r,o.name,o.strings,this,H):o.type===6&&(i=new X2(r,this,H)),this._$AV.push(i),o=L[++t]}M!==o?.index&&(r=I1.nextNode(),M++)}return I1.currentNode=z1,e}p(H){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,C),C+=L.strings.length-2):L._$AI(H[C])),C++}},X1=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,L,e){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=L,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=U1(this,H,C),g2(H)?H===x||H==null||H===""?(this._$AH!==x&&this._$AR(),this._$AH=x):H!==this._$AH&&H!==V1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):R3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==x&&g2(this._$AH)?this._$AA.nextSibling.data=H:this.T(z1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:L}=H,e=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=O2.createElement($3(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===e)this._$AH.p(C);else{let r=new j2(e,this),M=r.u(this.options);r.p(C),this.T(M),this._$AH=r}}_$AC(H){let C=T3.get(H.strings);return C===void 0&&T3.set(H.strings,C=new O2(H)),C}k(H){Q5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,e=0;for(let r of H)e===C.length?C.push(L=new V(this.O(f2()),this.O(f2()),this,this.options)):L=C[e],L._$AI(r),e++;e<C.length&&(this._$AR(L&&L._$AB.nextSibling,e),C.length=e)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let L=w3(H).nextSibling;w3(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},G1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,L,e,r){this.type=1,this._$AH=x,this._$AN=void 0,this.element=H,this.name=C,this._$AM=e,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=x}_$AI(H,C=this,L,e){let r=this.strings,M=!1;if(r===void 0)H=U1(this,H,C,0),M=!g2(H)||H!==this._$AH&&H!==V1,M&&(this._$AH=H);else{let t=H,o,i;for(H=r[0],o=0;o<r.length-1;o++)i=U1(this,t[L+o],C,o),i===V1&&(i=this._$AH[o]),M||=!g2(i)||i!==this._$AH[o],i===x?H=x:H!==x&&(H+=(i??"")+r[o+1]),this._$AH[o]=i}M&&!e&&this.j(H)}j(H){H===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},K2=class extends G1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===x?void 0:H}},q2=class extends G1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==x)}},Y2=class extends G1{constructor(H,C,L,e,r){super(H,C,L,e,r),this.type=5}_$AI(H,C=this){if((H=U1(this,H,C,0)??x)===V1)return;let L=this._$AH,e=H===x&&L!==x||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,r=H!==x&&(L===x||e);e&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},X2=class{constructor(H,C,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){U1(this,H)}},D3={M:U5,P:Z1,A:G5,C:1,L:F3,R:j2,D:R3,V:U1,I:X1,H:G1,N:q2,U:Y2,B:K2,F:X2},E9=z5.litHtmlPolyfillSupport;E9?.(O2,X1),(z5.litHtmlVersions??=[]).push("3.3.3");var N3=(V,H,C)=>{let L=C?.renderBefore??H,e=L._$litPart$;if(e===void 0){let r=C?.renderBefore??null;L._$litPart$=e=new X1(H.insertBefore(f2(),r),r,void 0,C??{})}return e._$AI(V),e};var K5=globalThis,S=class extends c1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=N3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V1}};S._$litElement$=!0,S.finalized=!0,K5.litElementHydrateSupport?.({LitElement:S});var $9=K5.litElementPolyfillSupport;$9?.({LitElement:S});(K5.litElementVersions??=[]).push("4.2.2");var f=V=>(H,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(V,H)}):customElements.define(V,H)};var F9={attribute:!0,type:String,converter:S2,reflect:!1,hasChanged:G2},D9=(V=F9,H,C)=>{let{kind:L,metadata:e}=C,r=globalThis.litPropertyMetadata.get(e);if(r===void 0&&globalThis.litPropertyMetadata.set(e,r=new Map),L==="setter"&&((V=Object.create(V)).wrapped=!0),r.set(C.name,V),L==="accessor"){let{name:M}=C;return{set(t){let o=H.get.call(this);H.set.call(this,t),this.requestUpdate(M,o,V,!0,t)},init(t){return t!==void 0&&this.C(M,void 0,V,t),t}}}if(L==="setter"){let{name:M}=C;return function(t){let o=this[M];H.call(this,t),this.requestUpdate(M,o,V,!0,t)}}throw Error("Unsupported decorator location: "+L)};function s(V){return(H,C)=>typeof C=="object"?D9(V,H,C):((L,e,r)=>{let M=e.hasOwnProperty(r);return e.constructor.createProperty(r,L),M?Object.getOwnPropertyDescriptor(e,r):void 0})(V,H,C)}function g(V){return s({...V,state:!0,attribute:!1})}var w1=(V,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(V,H,C),C);function K(V,H){return(C,L,e)=>{let r=M=>M.renderRoot?.querySelector(V)??null;if(H){let{get:M,set:t}=typeof L=="object"?C:e??(()=>{let o=Symbol();return{get(){return this[o]},set(i){this[o]=i}}})();return w1(C,L,{get(){let o=M.call(this);return o===void 0&&(o=r(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return w1(C,L,{get(){return r(this)}})}}var N9;function W3(V){return(H,C)=>w1(H,C,{get(){return(this.renderRoot??(N9??=document.createDocumentFragment())).querySelectorAll(V)}})}var q5={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",open_together:"Open together",tick:"Choose {name} to open together",add_other:"Show together with other flows",together:"Flows together",together_open:"Open {name} on its own",together_remove:"Take {name} off the drawing",together_add:"Add a flow",together_search:"Search by name",together_all:"All flows are on the drawing.",together_nothing:"No flow has this name.",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",between:"between {from} and {to}",outside:"outside {from} to {to}",any_change:"any change",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",yaml:"Show YAML",yaml_saved:"As it is in flows.yaml.",yaml_unsaved:"As it will be in flows.yaml. Your changes are not saved yet.",yaml_copied:"Copied",yaml_not_copied:"Selected. Copy it with the keyboard.",close:"Close",resize:"Drag to resize",cancel:"Cancel",edit_title:"Editing {name}",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",value_entity:"Entity",value_target:"Target",value_to:"To",value_state:"State",value_above:"Above",value_below:"Below",value_at:"At",value_after:"After",value_before:"Before",value_event:"Event",step_event:"Send event",step_scene:"Turn on scene",step_response:"Answer",value_scene:"Scene",value_response:"Answer",value_reason:"Reason",value_for:"for {duration}",value_timeout:"at most {duration}",value_duration:"{duration}",duration:"Duration",timeout:"Timeout",sunrise:"Sunrise",sunset:"Sunset",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose + in the toolbar, and then Trigger.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",disconnect:"Remove the connection to {name}",port_next:"next",redo:"Redo",run_nodes:"Run the action now",run_nodes_done:"Done: {name}",run_nodes_failed:"{name} failed: {error}",select_all:"Select all",selected:"{count} nodes selected",selected_help:"Drag one to move them all. The buttons above the drawing work on all of them.",duplicate:"Duplicate",copy:"Copy",cut:"Cut",paste:"Paste",disconnect_nodes:"Remove all connections",enable:"Enable",disable:"Disable",toggle:"Switch enabled and disabled",align_left:"Align left",align_right:"Align right",align_top:"Align top",align_bottom:"Align bottom",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Snap to grid",grid:"Grid",minimap:"Minimap",minimap_help:"Click or drag to look somewhere else"};var I3={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",open_together:"Samen openen",tick:"Kies {name} om samen te openen",add_other:"Samen met andere flows tonen",together:"Flows samen",together_open:"{name} apart openen",together_remove:"{name} van de tekening halen",together_add:"Flow toevoegen",together_search:"Zoek op naam",together_all:"Alle flows staan op de tekening.",together_nothing:"Geen flow met deze naam.",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",between:"tussen {from} en {to}",outside:"buiten {from} tot {to}",any_change:"elke wijziging",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",yaml:"YAML tonen",yaml_saved:"Zoals het in flows.yaml staat.",yaml_unsaved:"Zoals het in flows.yaml komt. Je wijzigingen zijn nog niet opgeslagen.",yaml_copied:"Gekopieerd",yaml_not_copied:"Geselecteerd. Kopieer met het toetsenbord.",close:"Sluiten",resize:"Sleep om de breedte te wijzigen",cancel:"Annuleren",edit_title:"{name} bewerken",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",value_entity:"Entiteit",value_target:"Doel",value_to:"Naar",value_state:"Toestand",value_above:"Boven",value_below:"Onder",value_at:"Om",value_after:"Na",value_before:"Voor",value_event:"Gebeurtenis",step_event:"Gebeurtenis versturen",step_scene:"Sc\xE8ne activeren",step_response:"Antwoorden",value_scene:"Sc\xE8ne",value_response:"Antwoord",value_reason:"Reden",value_for:"al {duration}",value_timeout:"hoogstens {duration}",value_duration:"{duration}",duration:"Duur",timeout:"Wachttijd",sunrise:"Zonsopgang",sunset:"Zonsondergang",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies + in de werkbalk, en dan Trigger.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder",redo:"Opnieuw",run_nodes:"Actie nu uitvoeren",run_nodes_done:"Uitgevoerd: {name}",run_nodes_failed:"{name} is mislukt: {error}",select_all:"Alles selecteren",selected:"{count} nodes geselecteerd",selected_help:"Versleep er een om ze allemaal te verplaatsen. De knoppen boven de tekening werken op allemaal.",duplicate:"Dupliceren",copy:"Kopi\xEBren",cut:"Knippen",paste:"Plakken",disconnect_nodes:"Alle verbindingen verwijderen",enable:"Inschakelen",disable:"Uitschakelen",toggle:"In- en uitgeschakeld omwisselen",align_left:"Links uitlijnen",align_right:"Rechts uitlijnen",align_top:"Boven uitlijnen",align_bottom:"Onder uitlijnen",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Vastklikken op raster",grid:"Raster",minimap:"Minimap",minimap_help:"Klik of sleep om ergens anders te kijken"};var W9={en:q5,nl:I3};function l(V,H,C={}){return(W9[(V??"en").split("-")[0]]??q5)[H].replace(/\{(\w+)\}/g,(e,r)=>String(C[r]??""))}var P=V=>V==null?[]:Array.isArray(V)?V:[V],w=V=>typeof V=="object"&&V!==null&&!Array.isArray(V);function F(V,H){let C=V??{},{translation_domain:L,translation_key:e}=C;return(L&&e?H.localize?.(`component.${L}.exceptions.${e}.message`,C.translation_placeholders??{}):void 0)||String(C.message??V)}function Y(V,H){let C=V.states[String(H)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(H)}function S1(V,H,C){let L=H?V.states[H]:void 0,e=String(C);if(!L)return e;if(typeof C=="string"&&V.formatEntityState)return V.formatEntityState(L,C);let r=L.attributes.unit_of_measurement;return r?`${e} ${String(r)}`:e}function e1(V,H,C=!1){let L=new Date(H),e=V.locale?.time_zone==="server"?V.config.time_zone:void 0,r=V.locale?.time_format,M={timeZone:e,hour:"2-digit",minute:"2-digit",second:"2-digit"};(r==="12"||r==="24")&&(M.hourCycle=r==="12"?"h12":"h23");let t=o=>o.toLocaleDateString("en-CA",{timeZone:e});return C&&t(L)!==t(new Date)&&(M.day="numeric",M.month="short"),new Intl.DateTimeFormat(V.language,M).format(L)}function h1(V,H){let C=(o,i)=>new Intl.NumberFormat(V.language,{style:"unit",unit:i,unitDisplay:"short",maximumFractionDigits:o<10&&i==="second"?1:0}).format(o);if(H<60)return C(H,"second");let[L,e,r]=H<3600?["minute","second",60]:["hour","minute",3600],M=Math.floor(H%r/(r/60)),t=C(Math.floor(H/r),L);return M?`${t} ${C(M,e)}`:t}var J2=V=>V.finished?(Date.parse(V.finished)-Date.parse(V.started))/1e3:0;function b1(V){if(typeof V=="number")return V;if(typeof V=="string"){let L=V.split(":").map(Number);if(L.some(Number.isNaN)||L.length>3)return;if(L.length===1)return L[0];let[e=0,r=0,M=0]=L;return e*3600+r*60+M}if(!w(V))return;let H={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[L,e]of Object.entries(V)){let r=Number(e)*(H[L]??NaN);if(Number.isNaN(r))return;C+=r}return C}function y2(V,H,C){let L=[];return H!==void 0&&L.push(l(V.language,"above",{limit:String(H)})),C!==void 0&&L.push(l(V.language,"below",{limit:String(C)})),L.join(` ${l(V.language,"and")} `)}var C5="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var z3="M4 22H2V2H4V22M22 7H6V10H22V7M16 14H6V17H16V14Z",U3="M20 2H22V22H20V2M2 10H18V7H2V10M8 17H18V14H8V17Z",G3="M22 22H2V20H22V22M10 2H7V18H10V2M17 8H14V18H17V8Z";var Q3="M22 2V4H2V2H22M7 22H10V6H7V22M14 16H17V6H14V16Z";var j3="M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z";var J1="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var K3="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var q3="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z";var Y5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",Y3="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var X3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var J3="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var r1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var C0="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var H0="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z";var H5="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",V0="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",L0="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",e0="M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z";var V5="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var r0="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var M0="M7,2V13H10V22L17,10H13L17,2H7Z";var t0="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var o0="M10,4V8H14V4H10M16,4V8H20V4H16M16,10V14H20V10H16M16,16V20H20V16H16M14,20V16H10V20H14M8,20V16H4V20H8M8,14V10H4V14H8M8,8V4H4V8H8M10,14H14V10H10V14M4,2H20A2,2 0 0,1 22,4V20A2,2 0 0,1 20,22H4C2.92,22 2,21.1 2,20V4A2,2 0 0,1 4,2Z";var i0="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var a0="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var A0="M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.43 19.12,14.63 17.79,15L19.25,16.44C20.88,15.61 22,13.95 22,12A5,5 0 0,0 17,7M16,11H13.81L15.81,13H16V11M2,4.27L5.11,7.38C3.29,8.12 2,9.91 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12C3.9,10.41 5.11,9.1 6.66,8.93L8.73,11H8V13H10.73L13,15.27V17H14.73L18.74,21L20,19.74L3.27,3L2,4.27Z";var n0="M3,7V13A9,9 0 0,0 12,22A9,9 0 0,0 21,13V7H17V13A5,5 0 0,1 12,18A5,5 0 0,1 7,13V7M17,5H21V2H17M3,5H7V2H3";var d0="M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z";var p0="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var m0="M19,13H5V11H19V13Z";var L5="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var l0="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var C2="M8,5.14V19.14L19,12.14L8,5.14Z";var k1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var s0="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var x0="M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z";var v0="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var u0="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var c0="M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z";var e5="M5 3A2 2 0 0 0 3 5H5M7 3V5H9V3M11 3V5H13V3M15 3V5H17V3M19 3V5H21A2 2 0 0 0 19 3M3 7V9H5V7M7 7V11H11V7M13 7V11H17V7M19 7V9H21V7M3 11V13H5V11M19 11V13H21V11M7 13V17H11V13M13 13V17H17V13M3 15V17H5V15M19 15V17H21V15M3 19A2 2 0 0 0 5 21V19M7 19V21H9V19M11 19V21H13V19M15 19V21H17V19M19 19V21A2 2 0 0 0 21 19Z";var X5="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var Z0="M18,18H6V6H18V18Z",S0="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var h0="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var f0="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z";var g0="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var O0="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var H2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},_1=V=>(...H)=>({_$litDirective$:V,values:H}),d1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,L){this._$Ct=H,this._$AM=C,this._$Ci=L}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var X=_1(class extends d1{constructor(V){if(super(V),V.type!==H2.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in H)H[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(H)}let C=V.element.classList;for(let L of this.st)L in H||(C.remove(L),this.st.delete(L));for(let L in H){let e=!!H[L];e===this.st.has(L)||this.nt?.has(L)||(e?(C.add(L),this.st.add(L)):(C.remove(L),this.st.delete(L)))}return V1}});var r5=V=>V??x;var y=(V,H)=>d`
  <svg
    class="icon"
    viewBox="0 0 24 24"
    role=${H?"img":"presentation"}
    aria-label=${H??""}
  >
    ${t1`<path d=${V}></path>`}
  </svg>
`,V2={not_started:L5,queued:J3,running:s0,done:Y5,yes:Y5,no:C0,skipped:L5,stopped:S0,cancelled:L5,error:C5};var B=O`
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
`,p1=O`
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
`,P1=O`
  /* As if the cards are in the page itself, which gives them their place. */
  :host {
    display: contents;
  }
  section {
    flex: none;
  }
  section.card {
    padding: 12px 16px;
  }
  /* Below something else in the same panel. */
  section.next {
    margin: 16px -16px 0;
    padding: 16px 16px 0;
    border-top: 1px solid var(--line);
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
  section > .plain,
  flow-frame > .plain {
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
`;var M5=(V,H)=>typeof V=="function"?V(H):V;var y0="important",I9=" !"+y0,w0=_1(class extends d1{constructor(V){if(super(V),V.type!==H2.ATTRIBUTE||V.name!=="style"||V.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(V){return Object.keys(V).reduce((H,C)=>{let L=V[C];return L==null?H:H+`${C=C.includes("-")?C:C.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(V,[H]){let{style:C}=V.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(H)),this.render(H);for(let L of this.ft)H[L]==null&&(this.ft.delete(L),L.includes("-")?C.removeProperty(L):C[L]=null);for(let L in H){let e=H[L];if(e!=null){this.ft.add(L);let r=typeof e=="string"&&e.endsWith(I9);L.includes("-")||r?C.setProperty(L,r?e.slice(0,-11):e,r?y0:""):C[L]=e}}return V1}});var J5=4,b0=280;function z9(V){if(V.newState!=="open")return;let H=V.currentTarget,C=H.previousElementSibling.getBoundingClientRect(),L=window.innerWidth-b0-J5;H.style.left=`${Math.max(J5,Math.min(C.left,L))}px`,H.style.top=`${C.bottom+J5}px`}function U9(V){V.stopPropagation();let H={ArrowDown:1,ArrowUp:-1}[V.key];if(!H)return;V.preventDefault();let L=[...V.currentTarget.querySelectorAll("button")],e=L.indexOf(V.target);L.at((e+H)%L.length)?.focus()}var k0=(V,H,C)=>d`
  <div
    id=${V}
    class="menu card"
    popover
    role="menu"
    aria-label=${H}
    style="max-width: ${b0}px"
    @beforetoggle=${z9}
    @keydown=${U9}
  >
    ${C.map((L,e)=>d`
        <button role="menuitem" ?autofocus=${!e} @click=${M=>{M.currentTarget.parentElement.hidePopover(),L.run()}}>
          <span style=${w0({color:L.color})}
            >${y(L.icon)}</span
          >
          ${L.label}
        </button>
      `)}
  </div>
`;var G9="input, textarea, select, [contenteditable], [role=dialog], dialog, flow-settings, flow-fields, flow-properties, flow-value";function B0(V,H){return[(H?V.metaKey:V.ctrlKey)&&"ctrl",V.shiftKey&&"shift",V.altKey&&"alt",V.key.toLowerCase()].filter(Boolean).join("+")}function T0(V,H,C){return V.flat().find(L=>L.shortcuts?.includes(C)&&!L.hidden?.(H)&&(L.enabled?.(H)??!0))}function R0(V,H){if(V.defaultPrevented)return!1;let C=V.composedPath();return C.some(L=>L instanceof Element&&L.matches(G9))||V.key.toLowerCase()==="c"&&String(getSelection())?!1:C[0]===document.body||C.includes(H)}var _0={ctrl:"key_ctrl",shift:"key_shift",alt:"key_alt",enter:"key_enter",delete:"key_delete"},P0={arrowleft:"\u2190",arrowright:"\u2192",arrowup:"\u2191",arrowdown:"\u2193"};function E0(V,H,C){let L=e=>e==="ctrl"&&C?"\u2318":P0[e]?P0[e]:_0[e]?l(H,_0[e]):e.toUpperCase();return V.split("+").map(L).join("+")}var $0=/Mac|iP/.test(navigator.platform),f1=class extends S{constructor(){super(...arguments);this.language="en";this.groups=[];this.disabled=!1;this._key=C=>{let L=this.getRootNode().host;if(this.disabled||!L||!R0(C,L))return;let e=T0(this.groups,this.context,B0(C,$0));e&&(C.preventDefault(),e.run?.(this.context))}}willUpdate(C){C.has("groups")&&this.setAttribute("role","toolbar")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._key)}render(){return this.groups.map(C=>C.filter(L=>!L.hidden?.(this.context))).filter(C=>C.length).map(C=>d`<div class="group">
            ${C.map(L=>this._button(L))}
          </div>`)}_button(C){let{language:L,context:e}=this,r=l(L,M5(C.label,e)),[M]=C.shortcuts??[],t=M?`${r} (${E0(M,L,$0)})`:r,o=C.count?.(e),i=()=>C.run?.(e),a=C.menu&&`menu-${M5(C.label,e)}`;return d`
      <button
        class=${X({round:!0,danger:!!C.danger})}
        title=${t}
        aria-label=${r}
        aria-pressed=${r5(C.pressed&&(C.pressed(e)?"true":"false"))}
        popovertarget=${r5(a)}
        aria-haspopup=${r5(a&&"menu")}
        ?disabled=${this.disabled||!(C.enabled?.(e)??!0)}
        @click=${i}
      >
        ${y(M5(C.icon,e))}
        ${o?d`<span class="count">${o}</span>`:x}
      </button>
      ${a?k0(a,r,C.menu(e)):x}
    `}};f1.styles=[B,O`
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
    `],n([s()],f1.prototype,"language",2),n([s({attribute:!1})],f1.prototype,"groups",2),n([s({attribute:!1,hasChanged:()=>!0})],f1.prototype,"context",2),n([s({type:Boolean})],f1.prototype,"disabled",2),f1=n([f("flow-actions")],f1);var{I:Q9}=D3,F0=V=>V;var D0=()=>document.createComment(""),L2=(V,H,C)=>{let L=V._$AA.parentNode,e=H===void 0?V._$AB:H._$AA;if(C===void 0){let r=L.insertBefore(D0(),e),M=L.insertBefore(D0(),e);C=new Q9(r,M,V,V.options)}else{let r=C._$AB.nextSibling,M=C._$AM,t=M!==V;if(t){let o;C._$AQ?.(V),C._$AM=V,C._$AP!==void 0&&(o=V._$AU)!==M._$AU&&C._$AP(o)}if(r!==e||t){let o=C._$AA;for(;o!==r;){let i=F0(o).nextSibling;F0(L).insertBefore(o,e),o=i}}}return C},B1=(V,H,C=V)=>(V._$AI(H,C),V),j9={},t5=(V,H=j9)=>V._$AH=H,N0=V=>V._$AH,o5=V=>{V._$AR(),V._$AA.remove()};var i5=_1(class extends d1{constructor(){super(...arguments),this.key=x}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(t5(V),this.key=H),C}});var W0=(V,H,C)=>{let L=new Map;for(let e=H;e<=C;e++)L.set(V[e],e);return L},I0=_1(class extends d1{constructor(V){if(super(V),V.type!==H2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(V,H,C){let L;C===void 0?C=H:H!==void 0&&(L=H);let e=[],r=[],M=0;for(let t of V)e[M]=L?L(t,M):M,r[M]=C(t,M),M++;return{values:r,keys:e}}render(V,H,C){return this.dt(V,H,C).values}update(V,[H,C,L]){let e=N0(V),{values:r,keys:M}=this.dt(H,C,L);if(!Array.isArray(e))return this.ut=M,r;let t=this.ut??=[],o=[],i,a,A=0,m=e.length-1,p=0,u=r.length-1;for(;A<=m&&p<=u;)if(e[A]===null)A++;else if(e[m]===null)m--;else if(t[A]===M[p])o[p]=B1(e[A],r[p]),A++,p++;else if(t[m]===M[u])o[u]=B1(e[m],r[u]),m--,u--;else if(t[A]===M[u])o[u]=B1(e[A],r[u]),L2(V,o[u+1],e[A]),A++,u--;else if(t[m]===M[p])o[p]=B1(e[m],r[p]),L2(V,e[A],e[m]),m--,p++;else if(i===void 0&&(i=W0(M,p,u),a=W0(t,A,m)),i.has(t[A]))if(i.has(t[m])){let h=a.get(M[p]),D=h!==void 0?e[h]:null;if(D===null){let c=L2(V,e[A]);B1(c,r[p]),o[p]=c}else o[p]=B1(D,r[p]),L2(V,e[A],D),e[h]=null;p++}else o5(e[m]),m--;else o5(e[A]),A++;for(;p<=u;){let h=L2(V,o[u+1]);B1(h,r[p]),o[p++]=h}for(;A<=m;){let h=e[A++];h!==null&&o5(h)}return this.ut=M,t5(V,o),V1}});var a5=(V,H)=>H.reduce((C,L)=>w(C)?C[L]:void 0,V);function z0(V,[H,...C],L){let e=V[H],r=C.length?z0(w(e)?e:{},C,L):L,{[H]:M,...t}=V;return(C.length?!Object.keys(r).length:r===void 0||r===""||r===null)?t:{...V,[H]:r}}var C3=V=>typeof V=="string"&&/\{[{%#]/.test(V);function R(V,H,C){let L=a5(V,H);return{name:H.join("."),value:L,change:e=>z0(V,H,e),...C,...C3(L)&&{selector:{template:{}},shown:"{{ \u2026 }}"}}}function U0(V){let[H,...C]=V;return C.length>1?`${H} +${C.length}`:V.filter(Boolean).join(", ")}function w2(V,H,C){let L=a5(H,C),e=R(H,C,{label:l(V.language,"value_entity"),shown:U0(P(L).map(r=>Y(V,r))),selector:{entity:{multiple:!0}}});return{...e,value:P(L),change:r=>e.change(P(r).length>1?r:P(r)[0])}}function A5(V,H){let C=V.devices?.[String(H)];return C?.name_by_user||C?.name||"\u2026"}function e2(V,H,C={}){let L=w(H.target)?H.target:{},e=[...P(L.entity_id).map(M=>Y(V,M)),...P(L.device_id).map(M=>A5(V,M)),...P(L.area_id).map(M=>V.areas?.[String(M)]?.name??String(M)),...[...P(L.floor_id),...P(L.label_id)].map(String)],r=typeof H.target=="string";return R(H,["target"],{label:l(V.language,"value_target"),shown:U0(e),selector:{target:C},...!r&&{value:L}})}function m1(V,H,C,L){let e=b1(a5(H,C)),r=e===void 0?"\u2026":h1(V,e);return R(H,C,{label:l(V.language,L==="value_timeout"?"timeout":"duration"),shown:l(V.language,L,{duration:r}),selector:{duration:{}}})}function l1(V){return typeof V=="boolean"?{boolean:{}}:typeof V=="number"?{number:{mode:"box",step:"any"}}:typeof V=="string"?{text:{}}:{object:{}}}function T1(V,H){if(typeof H=="boolean")return l(V.language,H?"yes":"no");let C=P(H);return C.some(L=>typeof L=="object")||!C.length?"\u2026":C.join(", ")}function o1(V){let H=V.replaceAll("_"," ");return H.charAt(0).toUpperCase()+H.slice(1)}var K9=(V,H,{options:C,translation_key:L},e)=>{let r=new Map(P(C).filter(w).map(t=>[t.value,String(t.label)])),M=`component.${e}.selector.${String(L)}.options`;return P(H).map(t=>L&&V.localize?.(`${M}.${String(t)}`)||(r.get(t)??String(t))).join(", ")},q9=(V,H)=>{if(!w(H))return"";let C=e=>{let r=w(H[e])?H[e]:{};if(r.active_choice==="entity"||"entity"in r)return Y(V,r.entity);let M=r.unit_of_measurement??"";return`${String(r.number??"\u2026")} ${String(M)}`.trim()},L={from:C("value_min"),to:C("value_max")};switch(H.type){case"above":case"below":return l(V.language,H.type,{limit:C("value")});case"between":case"outside":return l(V.language,H.type,L);default:return l(V.language,"any_change")}},Y9=(V,H)=>{let C=typeof H=="string"&&H.startsWith("-"),L=b1(C?H.slice(1):H);return L===void 0?"\u2026":`${C||L<0?"-":""}${h1(V,Math.abs(L))}`},G0={select:K9,numeric_threshold:q9,duration:Y9,entity:(V,H)=>P(H).map(C=>Y(V,C)).join(", ")};function n5(V,H,C,L){let[e="",r]=Object.entries(H)[0]??[],M=w(r)?r:{};if(Object.hasOwn(G0,e))return G0[e](V,C,M,L);let t=M.unit_of_measurement,o=T1(V,C);return typeof C=="number"&&t?`${o} ${String(t)}`:o}var X9=(V={})=>Object.entries(V).flatMap(([H,C])=>C.fields?Object.entries(C.fields):[[H,C]]);function b2(V,H){let[C="",L=""]=H.split(".",2);return V.localize?.(`component.${C}.services.${L}.name`)||V.services?.[C]?.[L]?.name||void 0}function Q0(V,H,C){let[L="",e=""]=C.split(".",2),r=V.services?.[L]?.[e],M=new Map(X9(r?.fields)),t=`component.${L}.services.${e}`,o=w(H.data)?H.data:{},i=Object.keys(o).map(A=>{let m=M.get(A),p=m?.selector??l1(o[A]);return R(H,["data",A],{label:V.localize?.(`${t}.fields.${A}.name`)||m?.name||o1(A),shown:n5(V,p,o[A],L),named:!0,selector:p})}),a="target"in H||!!r?.target;return{lead:b2(V,C)??(a?o1(e):C),values:a?[e2(V,H,r?.target??{}),...i]:i}}var J9=["trigger","platform","condition","device_id","domain","entity_id","type","subtype","metadata","id","alias","enabled"];function r2(V,H,C){let L=`component.${String(C.domain)}.device_automation`,e=String(C.type??""),r=String(C.subtype??""),M=String(C.entity_id),t=V.localize?.(`${L}.${H}_type.${e}`,{entity_name:V.states[M]?Y(V,M):A5(V,C.device_id),subtype:V.localize(`${L}.${H}_subtype.${r}`)||o1(r)}),o=[o1(e),o1(r)].filter(Boolean).join(" ");return{lead:t||`${A5(V,C.device_id)}: ${o}`,apart:!0,values:Object.keys(C).filter(i=>!J9.includes(i)).map(i=>i==="for"?m1(V,C,[i],"value_for"):R(C,[i],{label:V.localize?.(`${L}.extra_fields.${i}`)||o1(i),shown:T1(V,C[i]),named:!0,selector:l1(C[i])}))}}function H3(V,H,C,L,e){return{...R(H,[C],{label:l(V.language,L),...e}),change:r=>({...H,[C]:r??""})}}var j0={event:(V,H)=>({lead:l(V.language,"step_event"),apart:!0,values:[H3(V,H,"event","value_event",{shown:String(H.event??""),selector:{text:{}}}),...Object.entries(w(H.event_data)?H.event_data:{}).map(([C,L])=>R(H,["event_data",C],{label:C,shown:T1(V,L),named:!0,selector:l1(L)}))]}),scene:(V,H)=>({lead:l(V.language,"step_scene"),apart:!0,values:[H3(V,H,"scene","value_scene",{shown:H.scene?Y(V,H.scene):"",selector:{entity:{domain:"scene"}}})]}),set_conversation_response:(V,H)=>({lead:l(V.language,"step_response"),apart:!0,values:[H3(V,H,"set_conversation_response","value_response",{shown:String(H.set_conversation_response??""),selector:{text:{multiline:!0}}})]}),device_id:(V,H)=>r2(V,"action",H)};function V3(V,H){let C=Object.keys(j0).find(L=>L in H);return C?j0[C](V,H):void 0}var C6=["if","choose","parallel","sequence","triggers"],H6=["alias","enabled"];function k2(V,H){let C=e1(V,H.started);return H.outcome==="running"?l(V.language,"busy_since",{time:C}):H.outcome==="stopped"?l(V.language,"timed_out"):l(V.language,"done_at",{time:C})}var _2={type:"action",label:"type_action",icon:C2,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],runs:!0,editor:"action",refuses:V=>C6.find(H=>H in V),nameOf:V=>["event","scene"].find(H=>H in V),describe(V,H){let C=H.action??H.service;if(typeof C=="string")return[b2(V,C)??C,e2(V,H).shown].filter(Boolean).join(" \xB7 ");let L=V3(V,H);if(L){let e=L.values.map(({shown:r})=>r);return[L.lead,...e].filter(Boolean).join(" \xB7 ")}return Object.keys(H).find(e=>!H6.includes(e))??""},values(V,H){let C=H.action??H.service;return typeof C=="string"&&!C3(C)?Q0(V,H,C):V3(V,H)??{values:[]}},explain:(V,H,C)=>k2(V,C)};var K0=()=>!1;function q0(V){K0=V}function W(V,...H){K0()&&console.log(`Flows: ${V}`,...H)}var L3={triggers:{},conditions:{}},Y0=(V,H)=>Object.hasOwn(L3[V],H)?L3[V][H]:void 0;function V6(V,H){Object.assign(L3[V],H)}var X0=({connection:V})=>["triggers","conditions"].map(H=>V.subscribeMessage(C=>V6(H,C),{type:`${H.slice(0,-1)}_platforms/subscribe`}).catch(C=>(W(`no descriptions of ${H}`,C),()=>{})));var L6=["automation_behavior"];function J0(V,H){let[C="",L="_"]=H.split(".",2);return`component.${C}.${V}.${L}`}var e3=(V,H,C)=>V.localize?.(`${J0(H,C)}.name`)||void 0;function d5(V,H,C,L){let[e=""]=C.split(".",1),r=J0(H,C),M=Y0(H,C),t=w(L.options)?L.options:{},o=i=>{let a=["options",i];if(i==="for")return b1(t[i])===0?[]:[m1(V,L,a,"value_for")];let A=t[i],m=M?.fields?.[i]?.selector??l1(A);return L6.some(p=>p in m)?[]:[R(L,a,{label:V.localize?.(`${r}.fields.${i}.name`)||o1(i),shown:n5(V,m,A,e),named:!("numeric_threshold"in m),selector:m})]};return{lead:e3(V,H,C)??o1(C.replaceAll("."," ")),apart:!0,values:[..."entity_id"in L?[w2(V,L,["entity_id"])]:[],..."target"in L||M?.target?[e2(V,L,M?.target??{})]:[],...Object.keys(t).flatMap(o),..."for"in L?[m1(V,L,["for"],"value_for")]:[]]}}function e6(V,H,C){let L=P(H.entity_id).map(String),e=H.attribute,r=e===void 0?L[0]:void 0,M=P(H[C]);return R(H,[C],{label:l(V.language,`value_${C}`),shown:M.map(t=>S1(V,r,t)).join(", "),selector:{state:{entity_id:L,...e!==void 0&&{attribute:e},multiple:Array.isArray(H[C])}}})}function C7(V,H,C){return typeof H[C]!="number"?[]:[R(H,[C],{label:l(V.language,`value_${C}`),shown:l(V.language,C,{limit:String(H[C])}),selector:{number:{mode:"box",step:"any"}}})]}function r3(V,H,C){let L=H[C];if(typeof L!="string"||!/^\d\d?:\d\d(:\d\d)?$/.test(L))return[];let e=l(V.language,`value_${C}`),r=L.replace(/^(\d\d?:\d\d):00$/,"$1");return[R(H,[C],{label:e,shown:`${e.toLowerCase()} ${r}`,selector:{time:{}}})]}var H7=(V,H,C)=>typeof V[H]=="string"?[R(V,[H],{label:C,shown:V[H],selector:{text:{}}})]:[],V7=(V,H)=>"for"in H?[m1(V,H,["for"],"value_for")]:[],L7=V=>"condition"in V?"condition":"trigger",e7={state:(V,H)=>[w2(V,H,["entity_id"]),e6(V,H,L7(H)==="condition"?"state":"to"),...V7(V,H)],numeric_state:(V,H)=>[w2(V,H,["entity_id"]),...C7(V,H,"above"),...C7(V,H,"below"),...V7(V,H)],time:(V,H)=>[...r3(V,H,"at"),...r3(V,H,"after"),...r3(V,H,"before")],sun:(V,H)=>{let C=H.event;if(typeof C!="string")return[];let L=["sunrise","sunset"].map(e=>({value:e,label:l(V.language,e)}));return[R(H,["event"],{label:l(V.language,"value_event"),shown:L.find(({value:e})=>e===C)?.label??C,selector:{select:{options:L}}})]},event:(V,H)=>H7(H,"event_type",l(V.language,"value_event")),device:(V,H)=>r2(V,L7(H),H),mqtt:(V,H)=>H7(H,"topic","Topic")};function p5(V,H,C,L){if(!Object.hasOwn(e7,C))return d5(V,H,C,L);let e=e7[C](V,L);return Array.isArray(e)?{values:e}:e}var r7={numeric_state:(V,H,C)=>`${C} ${y2(V,H.above,H.below)}`,device:(V,H)=>{let C="condition"in H?"condition":"trigger",{lead:L,values:e}=r2(V,C,H);return[L,...e.map(({shown:r})=>r)].join(" \xB7 ")},state:(V,H,C)=>{let L=P(H.entity_id)[0],e=P(H.to??H.state);return!e.length||e.some(w)?C:`${C}: ${e.map(r=>S1(V,L,r)).join(", ")}`}},r6=["at","event_type","event","topic","id"];function m5(V,H,C,L){let e=M6(V,L.entity_id);if(Object.hasOwn(r7,C))return r7[C](V,L,e);let r=r6.map(o=>L[o]).find(o=>o!=null),M=P(r).filter(o=>!w(o)),t=d5(V,H,C,L);return[t.lead,...t.values.map(({shown:o})=>o),M.join(", ")].filter(Boolean).join(" \xB7 ")}var M6=(V,H)=>P(H).map(C=>Y(V,C)).join(", ");var t6=["and","or","not"],M3=V=>V.condition??t6.find(H=>H in V);function o6(V){let H=Object.entries(V.details).filter(([C,L])=>C!==""&&L.result&&"state"in L.result);return H.length===1?H[0][1]:void 0}var M7={type:"condition",label:"type_condition",icon:i0,color:"var(--purple-color, #926bc7)",matches:V=>M3(V)!==void 0||"condition"in V,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(V,H)=>m5(V,"conditions",String(M3(H)),H),values:(V,H)=>p5(V,"conditions",String(M3(H)),H),explain(V,H,C){let L=(A,m={})=>l(V.language,A,m),e=C.outcome==="yes";if(C.error){let A=F(C.error,V);return L("no_error",{error:A})}let r=o6(C)?.result;if(!r)return L(e?"yes_plain":"no_plain");let M=P(H.config.entity_id)[0],t=H.config.attribute===void 0?M:void 0,o=S1(V,t,r.state),i=e?y2(V,H.config.above,H.config.below):y2(V,r.wanted_state_above,r.wanted_state_below);if(i)return e?L("yes_limits",{value:o,limits:i}):L("no_value",{value:o,wanted:i});if(e)return L("yes_value",{value:o});let a=P(H.config.state??r.wanted_state);return!a.length||a.some(w)?L("no_plain"):L("no_value",{value:o,wanted:a.map(A=>S1(V,t,A)).join(", ")})}};var P2=V=>w(V.repeat)?V.repeat:{},t7={type:"repeat",label:"type_repeat",icon:u0,color:"var(--purple-color, #926bc7)",matches:V=>"repeat"in V,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:V=>"while"in P2(V)||"until"in P2(V)?"repeat":void 0,clean(V){if(!w(V.repeat))return V;let{sequence:H,...C}=V.repeat;return{...V,repeat:C}},editor(V){let H=P2(V);return!("for_each"in H)&&typeof H.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:H.count,change:L=>({...V,repeat:L===void 0?null:{count:L}})}]:[{label:"type_repeat",selector:{object:{}},value:H,change:L=>({...V,repeat:L})}]},values(V,H){let{count:C}=P2(H);if(typeof C!="number")return{values:[]};let L=R(H,["repeat","count"],{label:l(V.language,"repeat_times"),shown:l(V.language,"repeat_count",{count:String(C)}),selector:{number:{min:0,mode:"box"}}});return{values:[{...L,change:r=>r===void 0?{...H,repeat:null}:L.change(r)}]}},describe(V,H){let C=P2(H);if("count"in C)return l(V.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let L=P(C.for_each).map(e=>w(e)?"\u2026":String(e)).join(", ");return l(V.language,"repeat_each",{items:L})}return l(V.language,"repeat_endless")},explain(V,H,C){let L=C.details.repeat?.result??{},{index:e,count:r,item:M,finished:t}=L;if(t)return l(V.language,"rounds_done",{count:r??0});if(e===void 0)return"";let i=r!=null?M===void 0?"round_of":"round_item":"round",a=w(M)||Array.isArray(M)?"\u2026":M??"";return l(V.language,i,{index:e,count:r??"",item:a})}};var o7={type:"stop",label:"type_stop",icon:Z0,color:"var(--quiet)",matches:V=>"stop"in V,ports:()=>[],editor:"action",describe:(V,H)=>H.stop?String(H.stop):"",values:(V,H)=>({values:[R(H,["stop"],{label:l(V.language,"value_reason"),shown:String(H.stop??""),selector:{text:{}},change:C=>({...H,stop:C??""})})]}),explain:V=>l(V.language,"stopped")};var i7=V=>String(V.trigger??V.platform),a7={type:"trigger",label:"type_trigger",icon:M0,color:"var(--amber-color, #c77700)",starts:!0,matches:V=>"trigger"in V||"platform"in V,ports:()=>["next"],editor:"trigger",describe:(V,H)=>m5(V,"triggers",i7(H),H),values:(V,H)=>p5(V,"triggers",i7(H),H),explain(V,H,C){let L=e1(V,C.started),e=C.details.trigger;if(!e||e.platform===null)return l(V.language,"manual",{time:L});let r=e.entity_id,M=e.to_state;return typeof r=="string"&&M!==void 0&&M!==null?l(V.language,"became",{name:Y(V,r),state:S1(V,r,M),time:L}):l(V.language,"fired",{time:L})}};var A7={type:"variables",label:"type_variables",icon:O0,color:"var(--quiet)",matches:V=>"variables"in V&&!("action"in V),ports:()=>["next","on_error"],editor:"action",describe:(V,H)=>Object.keys(H.variables??{}).join(", "),values:(V,H)=>({values:Object.entries(w(H.variables)?H.variables:{}).map(([C,L])=>R(H,["variables",C],{label:C,shown:T1(V,L),named:!0,selector:l1(L)}))}),explain:(V,H,C)=>k2(V,C)};var n7={type:"wait_for_all",label:"type_wait_for_all",icon:K3,color:"var(--quiet)",matches:V=>"wait_for_all"in V,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:V=>l(V.language,"merge"),explain:(V,H,C)=>l(V.language,C.outcome==="running"?"paths_waiting":"paths_in")};var d7=["delay","wait_for_trigger","wait_template"],p7={type:"wait",label:"type_action",icon:h0,color:_2.color,matches:V=>d7.some(H=>H in V),ports:V=>"timeout"in V&&!("delay"in V)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:V=>d7.find(H=>H in V),describe(V,H){if(!("delay"in H))return l(V.language,"wait_event");let C=b1(H.delay),L=C===void 0?"\u2026":h1(V,C);return l(V.language,"wait",{duration:L})},values(V,H){if("delay"in H)return{values:[{...m1(V,H,["delay"],"value_duration"),change:r=>({...H,delay:r??0})}]};let C="timeout"in H;return{lead:l(V.language,"wait_event"),values:C?[m1(V,H,["timeout"],"value_timeout")]:[]}},explain(V,H,C){return C.outcome==="no"?l(V.language,"too_late"):C.outcome==="running"?l(V.language,"waiting_since",{time:e1(V,C.started)}):C.outcome==="stopped"?k2(V,C):l(V.language,"waited",{duration:h1(V,J2(C))})}};var l5=[a7,M7,o7,t7,n7,A7,p7,_2],i6=new Map(l5.map(V=>[V.type,V])),Q1=V=>l5.find(H=>H.matches(V)),b=V=>i6.get(V.type)??_2,M2=V=>b(V).ports(V.config);function t3(V,H){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return b(V).portText?.[H]??C[H]}function o3(V,H){let C=J2(H);return C<.1?"":h1(V,C)}function Q(V,H){let C=H.config.alias;if(typeof C=="string"&&C)return C;let L=V.replaceAll("_"," ").trim()||V;return L.charAt(0).toUpperCase()+L.slice(1)}var s5=(V,H)=>b(H).describe(V,H.config);function i3(V,H,C){return C.outcome==="error"?l(V.language,"failed",{error:F(C.error??"",V)}):C.outcome==="skipped"?l(V.language,"skipped"):C.outcome==="cancelled"?l(V.language,"interrupted"):b(H).explain?.(V,H,C)??""}function x5(V,H,C,L){let e=B2(L,H);return e?i3(V,C,e):l(V.language,L.visits[H]?"times":"not_reached",{count:L.visits[H]??0})}function B2(V,H){return V.steps.findLast(C=>C.node===H)}var a6=["next","then","else","on_error"];function m7(V){let H=[];for(let[C,L]of Object.entries(V))for(let e of a6)for(let r of L.links[e]??[])V[r]&&H.push({from:C,port:e,to:r,back:!1,via:[]});return H}function v5(V,H){let C=new Map;for(let t of H)C.set(t.from,[...C.get(t.from)??[],t]);let L=new Map,e=[],r=Object.keys(V),M=[...r.filter(t=>b(V[t]).starts),...r.filter(t=>!H.some(o=>o.to===t)),...r];for(let t of M){if(L.has(t))continue;L.set(t,"open"),e.push(t);let o=[{id:t,index:0}];for(;o.length;){let i=o[o.length-1],a=C.get(i.id)?.[i.index++];a?L.get(a.to)==="open"?a.back=!0:L.has(a.to)||(L.set(a.to,"open"),e.push(a.to),o.push({id:a.to,index:0})):(L.set(i.id,"closed"),o.pop())}}return e}function l7(V,H){let C=new Map(V.map(e=>[e,0])),L=H.filter(e=>!e.back);for(let e=!0;e;){e=!1;for(let{from:r,to:M}of L){let t=C.get(r)+1;C.get(M)<t&&(C.set(M,t),e=!0)}}return C}var u5={next:0,then:-.25,else:.25,on_error:.5};var s7=V=>V.reduce((H,C)=>H+C,0)/V.length,a3=class{constructor(H){this.below=new Map;this.above=new Map;this.cross=0;this.items=H}over(H,C){let L=Math.max(this.below.get(H)??0,C);this.below.set(H,L),H.above.set(this,L)}isOver(H){let C=new Set([this]);for(let L of C){if(L===H)return!0;for(let e of L.below.keys())C.add(e)}return!1}join(H){this.items.push(...H.items);for(let[C,L]of H.below)C.above.delete(H),this.over(C,L);for(let[C,L]of H.above)C.below.delete(H),C.over(this,L)}};function A6(V){let H=new Map(V.map(L=>[L,L.above.size])),C=V.filter(L=>!L.above.size);for(let L of C)for(let e of L.below.keys()){let r=H.get(e)-1;H.set(e,r),r||C.push(e)}return C}function x7(V,H,C,L){let e=new Map(V.flat().map(t=>[t,new a3([t])]));for(let t of V)for(let o=1;o<t.length;o++){let[i,a]=[t[o-1],t[o]],A=(i.size+a.size)/2+L;e.get(i).over(e.get(a),A)}for(let[t,o]of H){let[i,a]=[e.get(t),e.get(o)];if(!(i===a||i.isOver(a)||a.isOver(i))){i.join(a);for(let A of a.items)e.set(A,i)}}let r=A6([...new Set(e.values())]);for(let t of r)t.cross=Math.max(s7(t.items.map(o=>o.cross)),...[...t.above].map(([o,i])=>o.cross+i));let M=new Map;for(let{from:t,to:o,shift:i}of C){let[a,A]=[e.get(t),e.get(o)];a!==A&&(M.set(a,[...M.get(a)??[],{row:A,by:-i}]),M.set(A,[...M.get(A)??[],{row:a,by:i}]))}for(let t=0;t<24;t++)for(let o of t%2?r:[...r].reverse()){let i=M.get(o);if(!i)continue;let a=s7(i.map(({row:p,by:u})=>p.cross+u)),A=Math.max(...[...o.above].map(([p,u])=>p.cross+u)),m=Math.min(...[...o.below].map(([p,u])=>p.cross-u));o.cross=Math.max(A,Math.min(m,a))}for(let[t,o]of e)t.cross=o.cross}var n6=12,d6=8,u7=V=>V.reduce((H,C)=>H+C,0)/V.length;function v7(V,H,C){let L=-1/0,e=V.map((M,t)=>{let o=Math.max(H[t],L+M.size/2);return L=o+M.size/2+C,o}),r=u7(e.map((M,t)=>H[t]-M));V.forEach((M,t)=>{M.cross=e[t]+r})}function p6(V){let H=V.filter(({port:L,back:e})=>!e&&L!=="on_error"),C=L=>{let e=new Map;for(let r of H)e.set(r[L],(e.get(r[L])??0)+1);return new Set(H.filter(r=>e.get(r[L])===1))};return{ahead:C("from"),single:C("to")}}function c7(V,H,C,L){let e=v5(V,H),r=l7(e,H),M=new Map,t=[],o=(c,k,_)=>{let $={id:c,layer:k,cross:0,size:_};M.set(c,$),(t[k]??=[]).push($)};for(let c of e)o(c,r.get(c),C);let i=[],a=(c,k,_)=>i.push({from:M.get(c),to:M.get(k),shift:_*(C/2)}),{ahead:A,single:m}=p6(H);H.forEach((c,k)=>{if(c.back)return;let _=c.from,$=A.has(c)?0:Math.sign(u5[c.port])*(c.port==="on_error"?2:1);for(let U=r.get(c.from)+1;U<r.get(c.to);U++){let N=`#${k}.${U}`;o(N,U,n6),c.via.push(N),a(_,N,$),_=N}a(_,c.to,$)});let p=new Map,u=new Map;for(let{from:c,to:k,shift:_}of i)u.set(c,[...u.get(c)??[],[k,-_]]),p.set(k,[...p.get(k)??[],[c,_]]);for(let c of t)v7(c,c.map((k,_)=>_),L);for(let c=0;c<d6;c++){let k=c%2===0,_=k?p:u;for(let $ of k?t:[...t].reverse()){let U=G=>{let v=_.get(G);return v?u7(v.map(([Z,T])=>Z.cross+T)):G.cross},N=new Map($.map(G=>[G,U(G)]));$.sort((G,v)=>N.get(G)-N.get(v)),v7($,$.map(G=>N.get(G)),L)}}let h=c=>c.flatMap(k=>{let _=[k.from,...k.via,k.to].map(N=>M.get(N)),$=A.has(k)?0:1,U=m.has(k)?_.length:_.length-1;return _.slice($,U).slice(1).map((N,G)=>[_[$+G],N])}),D=H.filter(c=>!c.back);return x7(t,[...h(D.filter(c=>A.has(c)&&m.has(c))),...h(D)],i,L),M}var T2=(V,H=20)=>Math.round(V/H)*H;var c5=(V,[H,C],L)=>[V==="on_error"?H:H+L.main/2,C+u5[V]*L.cross],Z5=([V,H],C)=>[V-C.main/2,H];var s1={node:5e3,edge:400,label:150,outside:.6,same:800,join:40,close:80},S5=class{constructor(H){this._by=new Int16Array(H),this._to=new Int16Array(H)}clear(){this._by.fill(0),this._to.fill(0)}add(H,{by:C,to:L}){let e=(r,M)=>{r[H]=!r[H]||r[H]===M?M:-1};e(this._by,C),e(this._to,L)}strange(H,{by:C,to:L}){return this._by[H]!==0&&this._by[H]!==C&&this._to[H]!==L}joined(H,{by:C,to:L}){return this._to[H]===L&&this._by[H]!==C}},o2=class{constructor(H,C,L,e){let[r,M]=[C.main/2,C.cross/2],t=e.map(([A])=>A),o=e.map(([,A])=>A);for(let[A,m]of H)for(let p=0;p<3;p++){let u=r+18+p*14;t.push(A-u,A+u);let h=M+12+p*14;o.push(m-h,m+h)}this.mains=Z7(t),this.crosses=Z7(o),this.width=this.mains.length;let i=this.width*this.crosses.length;this.along=new Float64Array(i),this.across=new Float64Array(i),this.alongBy=new S5(i),this.acrossBy=new S5(i),this.best=new Float64Array(i*4).fill(1/0),this.from=new Int32Array(i*4);let a=H.map(([,A])=>A);this._addLengths(Math.min(...a),Math.max(...a));for(let[A,m]of H){let p=[A-r-18+2,A+r+18-2,m-M-12+2,m+M+12-2];this._charge(p,s1.edge,s1.edge);let u=[A-r,A+r,m-M,m+M];this._charge(u,s1.node,s1.node)}for(let A of L)this._charge(A,s1.label,s1.label);this._empty={along:this.along.slice(),across:this.across.slice()}}index([H,C]){return t2(this.crosses,C-.01)*this.width+t2(this.mains,H-.01)}spot(H){let C=H%this.width;return[this.mains[C],this.crosses[(H-C)/this.width]]}clear(){this.along.set(this._empty.along),this.across.set(this._empty.across),this.alongBy.clear(),this.acrossBy.clear()}take(H,C){for(let L=1;L<H.length;L++){let e=Math.min(H[L-1],H[L]),r=Math.abs(H[L]-H[L-1])===1,M=r?this.alongBy:this.acrossBy,t=r?this.along:this.across;M.add(e,C);let o=r?this.crosses:this.mains,i=r?this.width:1,a=r?Math.floor(e/this.width):e%this.width;for(let A of[-1,1])for(let m=a+A;Math.abs((o[m]??1/0)-o[a])<8;m+=A)t[e+(m-a)*i]+=s1.close}}static shared(H,C,L){return H.strange(C,L)?s1.same:H.joined(C,L)?s1.join:0}_addLengths(H,C){let{mains:L,crosses:e,width:r}=this;for(let M=0;M<e.length;M++){let o=e[M]<H||e[M]>C?1+s1.outside:1;for(let i=0;i<r;i++){let a=M*r+i;this.along[a]=((L[i+1]??1/0)-L[i])*o,this.across[a]=(e[M+1]??1/0)-e[M]}}}_charge([H,C,L,e],r,M){let{mains:t,crosses:o,width:i}=this,[a,A]=[t2(t,H),t2(t,C)],[m,p]=[t2(o,L),t2(o,e)];for(let u=m;u<p;u++)for(let h=Math.max(0,a-1);h<A;h++)this.along[u*i+h]+=r;for(let u=Math.max(0,m-1);u<p;u++)for(let h=a;h<A;h++)this.across[u*i+h]+=M}};function Z7(V){return V.sort((H,C)=>H-C),V.filter((H,C)=>!C||H-V[C-1]>.01)}function t2(V,H){let[C,L]=[0,V.length];for(;C<L;){let e=Math.floor((C+L)/2);V[e]<H?C=e+1:L=e}return C}var R2={corner:60,crossing:90,touch:400},m6=1.2,j1=0,n3=1;function S7(V,H,C,L,e){let{width:r,mains:M,crosses:t,along:o,across:i,alongBy:a,acrossBy:A}=V,{best:m,from:p}=V,u=[1,r,-1,-r],h=[H*4+C],[D,c]=[L%r,Math.floor(L/r)],k=v=>Math.abs(M[v%r]-M[D])+Math.abs(t[Math.floor(v/r)]-t[c]),_=new A3,$=H*4+C;m[$]=0,p[$]=-1,_.push($,0);let U=(v,Z,T)=>{let q=Number(v%r>0&&a.strange(v-1,e))+Number(a.strange(v,e)),j=Number(v>=r&&A.strange(v-r,e))+Number(A.strange(v,e));if(!q&&!j)return 0;if(Z!==T)return R2.touch;let y1=T%2===j1?j:q;return y1===2?R2.crossing:y1?R2.touch:0},N=(v,Z,T,q)=>{Z>=m[v]-.001||(m[v]===1/0&&h.push(v),m[v]=Z,p[v]=T,_.push(v,Z+q*m6))},G={points:[H,L],cost:1/0};for(let v=_.pop();v!==void 0;v=_.pop()){let Z=Math.floor(v/4),T=v%4;if(Z===L&&T===j1){G={points:l6(v,p),cost:m[v]};break}let q=m[v];for(let j=0;j<4;j++){if((j+2)%4===T)continue;let y1=Z%r;if(j===0&&y1===r-1||j===2&&!y1)continue;let u2=Z+u[j];if(u2<0||u2>=o.length)continue;let Z3=Math.min(Z,u2),S3=j%2===j1,f9=q+(S3?o:i)[Z3]+o2.shared(S3?a:A,Z3,e)+(T===j?0:R2.corner)+U(Z,T,j);N(u2*4+j,f9,v,k(u2))}Z===L&&T%2===n3&&N(L*4+j1,q+R2.corner+U(L,T,j1),v,0)}for(let v of h)m[v]=1/0;return G}function l6(V,H){let C=[];for(let L=V;L>=0;L=H[L]){let e=Math.floor(L/4);C.at(-1)!==e&&C.push(e)}return C.reverse()}var A3=class{constructor(){this._states=[];this._costs=[]}push(H,C){let[L,e]=[this._states,this._costs],r=L.length;for(;r;){let M=Math.floor((r-1)/2);if(e[M]<=C)break;L[r]=L[M],e[r]=e[M],r=M}L[r]=H,e[r]=C}pop(){let[H,C]=[this._states,this._costs],L=H[0],e=H.pop(),r=C.pop();if(e===void 0||r===void 0||!H.length)return L;let M=0;for(;;){let t=M*2+1;if(t>=H.length||(t+1<H.length&&C[t+1]<C[t]&&t++,C[t]>=r))break;H[M]=H[t],C[M]=C[t],M=t}return H[M]=e,C[M]=r,L}};var s6=2,x6=80;function h7(V,H,C,L){let e=new Map,r=a=>(e.has(a)||e.set(a,e.size+1),e.get(a)),M=V.map(a=>{let A=c5(a.port,H.get(a.from),C),m=Z5(H.get(a.to),C),p=a.port==="on_error";return{edge:a,start:A,end:m,out:p?[A[0],A[1]+18]:[A[0]+18,A[1]],into:[m[0]-18,m[1]],direction:p?n3:j1,by:r(`${a.from} ${a.port}`),to:r(a.to),order:Math.abs(m[0]-A[0])+Math.abs(m[1]-A[1])*2+(a.back||m[0]<A[0]?1e6:0)}}),t=new o2([...H.values()],C,L,M.flatMap(({out:a,into:A})=>[a,A])),o=new Map,i=({out:a,into:A,direction:m,by:p,to:u})=>S7(t,t.index(a),m,t.index(A),{by:p,to:u});for(let a of[...M].sort((A,m)=>A.order-m.order)){let A=i(a);o.set(a.edge,A),t.take(A.points,a)}for(let a=0;a<s6&&M.length<=x6;a++)for(let A of M){t.clear();for(let m of M)m!==A&&t.take(o.get(m.edge).points,m);o.set(A.edge,i(A))}return M.map(({edge:a,start:A,end:m,by:p,to:u})=>{let h=o.get(a).points.map(D=>t.spot(D));return{edge:a,by:p,to:u,corners:v6([A,...h,m])}})}var v6=V=>V.filter((H,C)=>{let[L,e]=[V[C-1],V[C+1]];return!L||!e?!0:!(h5(L[0],H[0])&&h5(H[0],e[0])||h5(L[1],H[1])&&h5(H[1],e[1]))}),h5=(V,H)=>Math.abs(V-H)<.01;function O7(V,H){let{points:C}=V,L=C.length-1,e=C.slice(1).map((M,t)=>{let o=C[t];return{from:o,to:M,over:o.y===M.y?u6(V,o,M,H):[]}}),r=`M ${K1(C[0])}`;return e.forEach(({from:M,to:t,over:o},i)=>{let a=t.x>M.x?5:-5;for(let p of o)r+=` L ${K1({x:p-a,y:t.y})}`,r+=` A 5 5 0 0 ${a>0?1:0} ${K1({x:p+a,y:t.y})}`;let A=e[i+1];if(!A){r+=` L ${K1(C[L])}`;return}let m=Math.min(8,p3(M,t)/2,p3(t,A.to)/2,...o.map(p=>Math.abs(t.x-p)-5),...A.over.map(p=>Math.abs(t.x-p)-5));r+=` L ${K1(f7(t,M,m))}`,r+=` Q ${K1(t)} ${K1(f7(t,A.to,m))}`}),r}function u6(V,H,C,L){let e=C.x>H.x,[r,M]=e?[H.x,C.x]:[C.x,H.x],t=new Set;for(let{points:i,by:a,to:A}of L)if(!(a===V.by||A===V.to))for(let m=1;m<i.length;m++){let[p,u]=[i[m-1],i[m]],h=p.x===u.x,D=p.x<r+5+1||p.x>M-5-1;!h||D||Math.min(p.y,u.y)<H.y&&Math.max(p.y,u.y)>H.y&&t.add(p.x)}let o=-1/0;return[...t].sort((i,a)=>e?i-a:a-i).filter(i=>Math.abs(i-o)<10?!1:(o=i,!0))}var p3=(V,H)=>Math.abs(V.x-H.x)+Math.abs(V.y-H.y);function f7(V,H,C){let L=C/(p3(V,H)||1);return{x:V.x+(H.x-V.x)*L,y:V.y+(H.y-V.y)*L}}var g7=V=>Math.round(V*10)/10,K1=({x:V,y:H})=>`${g7(V)} ${g7(H)}`;var c6=110,f5={width:48,short:36,height:18},y7={right:76,down:72};function Z6(V,H){let C=new Map;for(let L of Object.keys(V)){let e=H?.[L];if(!Array.isArray(e)||!e.slice(0,2).every(Number.isFinite)||e.length<2)return;C.set(L,{x:e[0],y:e[1]})}return C}function S6(V,H,C,L,e){let r=new Map;if(L){v5(V,H);for(let[M,{x:t,y:o}]of L)r.set(M,[t+C.main/2,o+C.cross/2])}else{let M=c7(V,H,C.cross,e),t=Math.min(...Object.keys(V).map(o=>M.get(o).cross));for(let{id:o,layer:i,cross:a}of M.values())r.set(o,[i*(C.main+c6)+C.main/2,T2(a-t)+C.cross/2])}return r}var h6=({x:V,y:H},C)=>C?{x:V+6,y:H+12}:{x:V+12,y:H-f5.height-2};function E2(V,H,C=!1,L=null,e={x:0,y:0}){let r=Object.keys(V);if(!r.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],inputs:[],origin:{x:0,y:0}};let M=([v,Z])=>C?{x:Z,y:v}:{x:v,y:Z},t=C?{main:H.height,cross:H.width}:{main:H.width,cross:H.height},o=m7(V),i=C?void 0:Z6(V,L),a=S6(V,o,t,i,C?y7.down:y7.right),A=new Map(r.map(v=>[v,a.get(v)])),m=new Set(o.map(({from:v,port:Z})=>`${v} ${Z}`)),p=r.flatMap(v=>M2(V[v]).map(Z=>{let T=M(c5(Z,A.get(v),t)),q=h6(T,C!==(Z==="on_error"));return{from:v,port:Z,at:T,label:q}})),u=r.filter(v=>!b(V[v]).starts).map(v=>({to:v,at:M(Z5(A.get(v),t))})),h=p.filter(({from:v,port:Z})=>Z!=="next"&&m.has(`${v} ${Z}`)).map(({port:v,label:{x:Z,y:T}})=>{let q=v==="on_error"?f5.short:f5.width,[j,y1]=[Z+q,T+f5.height];return C?[T,y1,Z,j]:[Z,j,T,y1]}),D=h7(o,A,t,h).map(({corners:v,by:Z,to:T})=>({by:Z,to:T,points:v.map(M)})),c=[...A].map(([v,Z])=>{let{x:T,y:q}=M(Z);return[v,{x:T-H.width/2,y:q-H.height/2}]}),k=[...D.flatMap(({points:v})=>v),...c.flatMap(([,{x:v,y:Z}])=>[{x:v,y:Z},{x:v+H.width,y:Z+H.height}])],[_,$]=[k.map(({x:v})=>v),k.map(({y:v})=>v)],U={x:e.x-Math.min(..._),y:e.y-Math.min(...$)},N=({x:v,y:Z})=>({x:v+U.x,y:Z+U.y}),G=D.map(({points:v,...Z})=>({...Z,points:v.map(N)}));return{width:Math.max(..._)+U.x,height:Math.max(...$)+U.y,nodes:new Map(c.map(([v,Z])=>[v,N(Z)])),links:o.map(({from:v,port:Z,to:T},q)=>({from:v,port:Z,to:T,path:O7(G[q],G)})),exits:p.map(v=>({...v,at:N(v.at),label:N(v.label)})),inputs:u.map(({to:v,at:Z})=>({to:v,at:N(Z)})),origin:U}}var w7="flow-panel-";function $2(V,H=[]){try{let C=localStorage.getItem(w7+V),L=C===null?H:JSON.parse(C);return Array.isArray(L)?L.map(String):H}catch{return H}}function F2(V,H){try{localStorage.setItem(w7+V,JSON.stringify(H))}catch{}}function m3(V,H,C){let{alias:L,...e}=C.config;return{name:"alias",label:l(V.language,"name"),shown:Q(H,C),selector:{text:{placeholder:Q(H,{...C,config:e})}},value:L??"",change:r=>r?{alias:r,...e}:e}}var f6=14;function g6(V){let H=20*V;for(;H<f6;)H*=2;return H}var b7={name:"grid",label:"grid",icon:o0,behind:!0,wide:!0,render:({drawing:{origin:V},view:{x:H,y:C,zoom:L}})=>{let e=g6(L),r=(M,t)=>M+t*L-e/2;return d`
      <div
        class="grid"
        style="background-size:${e}px ${e}px;
        background-position:${r(H,V.x)}px ${r(C,V.y)}px"
      ></div>
    `}};var z={width:230,height:84},q1=24,k7=.1,O6=2,_7=(V,H,C)=>Math.min(C,Math.max(H,V));function P7(V,H,C,L,e){let{width:r,height:M}=V,t=Math.min((r-2*q1)/H.width,(M-2*q1)/H.height),o=_7(t,e?k7:.85,1),i=(a,A,m,p,u)=>A*o<=a-2*q1?(a-A*o)/2:m?q1:a/2-(p+u)*o;return{x:i(r,H.width,!L,C.x,z.width/2),y:i(M,H.height,L,C.y,z.height/2),zoom:o}}function B7({x:V,y:H,zoom:C},L,{x:e,y:r}){let M=_7(C*L,k7,O6),t=M/C;return{x:e-(e-V)*t,y:r-(r-H)*t,zoom:M}}var T7=({x:V,y:H,zoom:C},{width:L,height:e})=>({x:(L/2-V)/C,y:(e/2-H)/C}),R7=({zoom:V},{x:H,y:C},{width:L,height:e})=>({x:L/2-H*V,y:e/2-C*V,zoom:V});function E7({x:V,y:H,zoom:C},L,e){let r=(M,t,o)=>M<q1?q1-M:Math.min(0,o-q1-M-t*C);return{x:r(V+L.x*C,z.width,e.width),y:r(H+L.y*C,z.height,e.height)}}var g5=40,J=class extends S{constructor(){super(...arguments);this.language="en";this.nodes={};this.selected=[];this.narrow=!1}_at(C){let L=this._svg.getScreenCTM().inverse(),{x:e,y:r}=new DOMPoint(C.clientX,C.clientY).matrixTransform(L);return{x:e,y:r}}_down(C){if(C.pointerType==="mouse"&&C.button!==0)return;this._svg.setPointerCapture(C.pointerId);let L=this._at(C),e=T7(this.view,this.size),r=C.target instanceof Element&&C.target.matches(".frame");this._grip=r?{x:e.x-L.x,y:e.y-L.y}:{x:0,y:0},this._drag(C)}_drag(C){if(!this._grip)return;let{x:L,y:e}=this._at(C),r={x:L+this._grip.x,y:e+this._grip.y};this.dispatchEvent(new CustomEvent("center",{detail:r}))}_up(){this._grip=void 0}render(){let{drawing:C,view:L,size:e}=this;if(!C.width)return x;let r=[-g5,-g5,C.width+2*g5,C.height+2*g5];return d`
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
          ${C.links.map(({path:M})=>t1`<path d=${M}></path>`)}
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
    `}_node(C,{x:L,y:e}){let r=this.nodes[C];if(!r)return x;let{run:M}=this,t={node:!0,selected:this.selected.includes(C),quiet:M?!M.visits[C]:!r.enabled,failed:!!M&&B2(M,C)?.outcome==="error"};return t1`
      <rect class=${X(t)} style="--tint:${b(r).color}"
        x=${L} y=${e} width=${z.width} height=${z.height} rx="12"></rect>`}};J.styles=[B,O`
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
    `],n([s()],J.prototype,"language",2),n([s({attribute:!1})],J.prototype,"nodes",2),n([s({attribute:!1})],J.prototype,"run",2),n([s({attribute:!1})],J.prototype,"selected",2),n([s({type:Boolean,reflect:!0})],J.prototype,"narrow",2),n([s({attribute:!1})],J.prototype,"drawing",2),n([s({attribute:!1})],J.prototype,"view",2),n([s({attribute:!1})],J.prototype,"size",2),n([K("svg")],J.prototype,"_svg",2),J=n([f("flow-minimap")],J);var $7={name:"minimap",label:"minimap",icon:d0,render:({hass:V,flow:H,run:C,selected:L,narrow:e,drawing:r,view:M,size:t,centerOn:o})=>{let i=a=>o(a.detail);return d`
      <flow-minimap
        .language=${V.language}
        .nodes=${H.nodes}
        .run=${C}
        .selected=${L}
        .narrow=${e}
        .drawing=${r}
        .view=${M}
        .size=${t}
        @center=${i}
      ></flow-minimap>
    `}};var O5=[b7,$7];var F7=({name:V,label:H,icon:C,wide:L})=>({label:H,icon:C,hidden:e=>!!L&&e.narrow,pressed:e=>e.shown.includes(V),run:e=>e.toggle(V)});var D7={label:"snap",icon:n0,pressed:V=>V.snapping,hidden:V=>V.narrow||!V.editing,run:V=>V.toggleSnap()};var N7={label:"zoom_fit",icon:r0,run:V=>V.fitAll()};var W7={label:"zoom_in",icon:k1,run:V=>V.zoomMiddle(1.25)};var I7={label:"zoom_out",icon:m0,run:V=>V.zoomMiddle(.8)};var z7=[[W7,I7,N7],[D7,...O5.map(F7)]];var U7=V=>H=>{H.stopPropagation(),V()},G7=({from:V,port:H,at:C},L,e,r)=>d`
  <button
    class=${X({dot:!0,failed:H==="on_error",active:e})}
    data-from=${V}
    data-port=${H}
    style="left:${C.x}px;top:${C.y}px"
    title=${L}
    aria-label=${L}
    @click=${U7(r)}
  ></button>
`,Q7=({to:V,at:H},C,L)=>d`
  <span
    class=${X({dot:!0,input:!0,refused:C})}
    data-id=${V}
    style="left:${H.x}px;top:${H.y}px"
    aria-hidden="true"
    @click=${L}
  ></span>
`,j7=({x:V,y:H},C,L)=>d`
  <button
    class="remove round card"
    style="left:${V}px;top:${H}px"
    title=${C}
    aria-label=${C}
    @click=${U7(L)}
  >
    ${y(r1)}
  </button>
`;var i2=8,g1=class extends S{constructor(){super(...arguments);this._resize=new ResizeObserver(()=>this.place());this._toggled=C=>{C.target===this&&C.newState==="closed"&&this.dispatchEvent(new CustomEvent("closed"))}}connectedCallback(){super.connectedCallback(),this.popover="auto",this.setAttribute("role","dialog"),this.addEventListener("toggle",this._toggled),this._resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("toggle",this._toggled),this._resize.disconnect()}firstUpdated(){this.showPopover(),this.place(),"text"in this.value.selector&&this._focus()}updated(){this.setAttribute("aria-label",this.value.label)}async _focus(){for(let C=0;C<20&&this.isConnected;C++){if(this._selector?.shadowRoot?.querySelector("#selector")?.shadowRoot?.querySelector("ha-input, ha-textarea")){this._selector.focus();return}await new Promise(e=>{setTimeout(e,50)})}}_key(C){let{text:L}=this.value.selector;C.key==="Enter"&&L&&!L.multiline&&this.hidePopover()}place(){if(!this.anchor.isConnected)return;let C=this.anchor.getBoundingClientRect(),{offsetWidth:L,offsetHeight:e}=this,r=C.bottom+i2,M=r+e+i2<=window.innerHeight,t=Math.min(C.left,window.innerWidth-L-i2);this.style.left=`${Math.max(i2,t)}px`,this.style.top=`${Math.max(i2,M?r:C.top-i2-e)}px`}_changed(C){C.stopPropagation();let L=this.value.change(C.detail.value);this.dispatchEvent(new CustomEvent("changed",{detail:L}))}render(){let{label:C,selector:L,value:e}=this.value;return d`
      <ha-selector
        .hass=${this.hass}
        .label=${C}
        .selector=${L}
        .value=${e}
        .required=${!1}
        @value-changed=${this._changed}
        @keydown=${this._key}
      ></ha-selector>
    `}};g1.styles=[B,O`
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
    `],n([s({attribute:!1})],g1.prototype,"hass",2),n([s({attribute:!1})],g1.prototype,"value",2),n([s({attribute:!1})],g1.prototype,"anchor",2),n([K("ha-selector")],g1.prototype,"_selector",2),g1=n([f("flow-value")],g1);var x1=V=>({x:V.clientX,y:V.clientY});var K7=(V,H)=>{let C=H.target instanceof Element&&H.target.closest(".dot[data-port]");if(!C)return;let{from:L,port:e}=C.dataset;return V.from=V.drawing.exits.find(M=>M.from===L&&M.port===e),V.pointer=void 0,{move(M){V.pointer=V.inside(M)},end(M){V.pointer&&V.connect(M&&V.nodeUnder(M))},stop:()=>{V.from=V.pointer=void 0}}};var q7=(V,H)=>{let C=V.nodeAt(H.target);if(!V.editing||V.narrow||V.from||!C)return;let L=x1(H),e=V.selected.includes(C)?V.selected:[C],r=t=>{let{nodes:o,origin:i}=V.drawing,{x:a,y:A}=o.get(t);return{x:a-i.x,y:A-i.y}},M=new Map(e.map(t=>[t,r(t)]));return{move(t){let{zoom:o}=V.view,{x:i,y:a}=M.get(C),A=V.snapping?20:1,m={x:T2(i+(t.x-L.x)/o,A)-i,y:T2(a+(t.y-L.y)/o,A)-a},p=r(C);if(p.x===i+m.x&&p.y===a+m.y)return;let u=e.map(h=>{let D=M.get(h);return[h,[D.x+m.x,D.y+m.y]]});V.tell("nodes-moved",Object.fromEntries(u))}}};var y5=V=>({move:(H,C)=>V.pan(H.x-C.x,H.y-C.y)});var Y7=(V,H)=>{if(!V.editing||!H.shiftKey||V.nodeAt(H.target))return;let C=V.inside(x1(H)),L=()=>{V.box=void 0};return{move(e){V.box={from:C,to:V.inside(e)}},end(e){let{box:r}=V;L(),e&&r&&V.tell("node-selected",y6(V.drawing.nodes,r))},stop:L}};function y6(V,{from:H,to:C}){let L=(e,r,M,t)=>e<Math.max(M,t)&&e+r>Math.min(M,t);return[...V].filter(([,{x:e,y:r}])=>L(e,z.width,H.x,C.x)&&L(r,z.height,H.y,C.y)).map(([e])=>e)}var X7=[K7,q7,Y7,y5];var J7=V=>({move(H,C,L){if(!L)return;let e=r=>Math.hypot(r.x-L.x,r.y-L.y)||1;V.pan((H.x-C.x)/2,(H.y-C.y)/2),V.zoomAt(e(H)/e(C),{x:(H.x+L.x)/2,y:(H.y+L.y)/2})}});var C4=t1`
  <defs>
    ${["","-taken","-failed"].map(V=>t1`
        <marker id="arrow${V}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${V}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function H4({port:V,taken:H,path:C},L,e){let r=V==="on_error";return t1`
    <path class=${["link",H&&"taken",r&&"failed",L&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end=${e?`url(#arrow${r?"-failed":H?"-taken":""})`:"none"}></path>`}var V4=({from:V,port:H,to:C,path:L},e)=>t1`
  <path class="grip" d=${L}
    @click=${r=>e(r,{from:V,port:H,to:C})}></path>`;function L4(V,H,C){if(!V||!H)return x;let{x:L,y:e}=V.at,M=C!==(V.port==="on_error")?`V ${(e+H.y)/2} H ${H.x} V ${H.y}`:`H ${(L+H.x)/2} V ${H.y} H ${H.x}`;return t1`<path class="link chosen" d="M ${L} ${e} ${M}"></path>`}function e4(V){let H=document.createElementNS("http://www.w3.org/2000/svg","path");return H.setAttribute("d",V),H.getPointAtLength(H.getTotalLength()/2)}function r4(V,{id:H,node:C,place:L,run:e,selected:r,named:M,pills:t,refused:o,click:i,focus:a}){let A=b(C),m=e?.visits[H]??0,p=e?B2(e,H)?.outcome:void 0,u=e?x5(V,H,C,e):s5(V,C);return d`
    <button
      class=${X({node:!0,card:!0,[`is-${p}`]:!!p,unreached:!!e&&!m,disabled:!C.enabled,selected:r,named:M,refused:o})}
      data-id=${H}
      style="left:${L.x}px;top:${L.y}px;--tint:${A.color}"
      aria-pressed=${r?"true":"false"}
      title=${u}
      @click=${i}
      @focus=${a}
    >
      <span class="kind"
        >${y(A.icon,l(V.language,A.label))}</span
      >
      <span class="words">
        <span class="title">${Q(H,C)}</span>
        ${t?x:d`<span class="line">
                ${!e&&!C.enabled?l(V.language,"disabled"):u}
              </span>`}
      </span>
      ${p?d`
              <span class="badge outcome-${p}">
                ${y(V2[p])}
                ${m>1?d`<span class="count">${m}×</span>`:x}
              </span>
            `:x}
    </button>
  `}var M4=2;function t4({id:V,place:H,title:C,lead:L,apart:e,values:r=[],open:M,click:t}){let o=h=>{let{name:D,label:c,shown:k,named:_}=h,$=U=>t(U,h);return d`
      <button
        class=${X({pill:!0,empty:!k,open:D===M})}
        data-value=${D}
        title=${k?`${c}: ${k}`:c}
        aria-haspopup="dialog"
        @click=${$}
      >
        ${_&&k?d`<span class="name">${c}</span>`:x}
        ${k||`${c}\u2026`}
      </button>
    `},i=h=>t(h,C),[a,...A]=r.slice(0,M4),m=r.length-M4,p=L&&(e||!A.length),u=d`
    <div class="row">
      ${L?d`<span class="lead" title=${L}>${L}</span>`:x}
      ${p?x:a&&o(a)}
    </div>
    <div class="row">
      ${p?a&&o(a):x} ${A.map(o)}
      ${m>0?d`<span class="more">+${m}</span>`:x}
    </div>
  `;return d`
    <div class="pills" data-id=${V} style="left:${H.x}px;top:${H.y}px">
      <button
        class=${X({rename:!0,open:C.name===M})}
        data-value=${C.name}
        title="${C.label}: ${C.shown}"
        aria-label="${C.label}: ${C.shown}"
        aria-haspopup="dialog"
        @click=${i}
      >
        ${C.shown}
      </button>
      ${a?u:x}
    </div>
  `}var o4=O`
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
    width: ${z.width}px;
    height: ${z.height}px;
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
  .named .words {
    align-self: flex-start;
  }
  /* On top of a node, where its words would be. Only the values can be clicked, and the
     rest goes to the node below. */
  .pills {
    position: absolute;
    width: ${z.width}px;
    height: ${z.height}px;
    padding: 31px 5px 0 59px;
    font-size: 12px;
    line-height: 18px;
    pointer-events: none;
  }
  /* On top of the title, which the node itself shows. */
  .rename {
    position: absolute;
    top: 9px;
    left: 54px;
    max-width: 170px;
    height: 21px;
    padding: 0 5px;
    overflow: hidden;
    white-space: nowrap;
    border: 1px solid transparent;
    border-radius: 6px;
    background: none;
    color: transparent;
    font-size: 14px;
    font-weight: 500;
    line-height: 19px;
    cursor: text;
    pointer-events: auto;
  }
  .rename:hover,
  .rename.open {
    border-color: var(--busy);
    background: color-mix(in srgb, var(--busy) 10%, transparent);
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
  .connecting .rename,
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
  /* Nothing starts here, so only show it as a target while somebody connects. */
  .input {
    cursor: inherit;
  }
  .input:hover {
    border-color: var(--quiet);
    background: var(--card);
  }
  .connecting .input:not(.refused) {
    border-color: var(--busy);
  }
  .connecting .input:not(.refused):hover {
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
`;var w6=5,b6=56,k6=50,_6=60,P6=({nodes:V,layout:H},C)=>E2(V,z,C,H),B6=({from:V,to:H})=>d`
  <div
    class="box"
    style="left:${Math.min(V.x,H.x)}px;top:${Math.min(V.y,H.y)}px;
    width:${Math.abs(V.x-H.x)}px;height:${Math.abs(V.y-H.y)}px"
  ></div>
`,E=class extends S{constructor(){super(...arguments);this.draw=P6;this.selected=[];this.narrow=!1;this.editing=!1;this.view={x:0,y:0,zoom:1};this.drawing=E2({},z);this.shown=$2("overlays");this.snapping=$2("snap",["on"]).length>0;this._size={width:0,height:0};this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>{let{width:C,height:L}=this._stage.getBoundingClientRect();this._size={width:C,height:L},this._untouched&&this._fit()});this._wheel=C=>{C.preventDefault(),C.ctrlKey||C.metaKey?this.zoomAt(Math.exp(-C.deltaY/200),x1(C)):this.pan(-C.deltaX,-C.deltaY)};this._choose=(C,L)=>{this._dragging||this.from||(C.stopPropagation(),this._link=L,this.updateComplete.then(()=>this._removeButton?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this.from=this.box=this._link=this._gesture=void 0,this._open=void 0),!C.has("flow")&&!C.has("narrow"))return;let L=C.get("flow"),e=L?.flow_id===this.flow.flow_id&&!C.has("narrow");if(e&&L.nodes===this.flow.nodes&&L.layout===this.flow.layout)return;let{origin:r}=this.drawing,M=performance.now();this.drawing=this.draw(this.flow,this.narrow);let t=Math.round(performance.now()-M);if(t>k6&&W(`drawing took ${t} ms`,this.flow.flow_id),this._untouched=!e||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!L?.layout)return;let{x:o,y:i,zoom:a}=this.view,A=this.drawing.origin;this.view={x:o+(r.x-A.x)*a,y:i+(r.y-A.y)*a,zoom:a}}get places(){let{nodes:C,origin:L}=this.drawing;return Object.fromEntries([...C].map(([e,{x:r,y:M}])=>[e,[Math.round(r-L.x),Math.round(M-L.y)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit(),this._window?.place()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,L={}){return l(this.hass.language,C,L)}_fit(C=!!this.drawing.frames&&!this.narrow){let L=this._space,e=this.drawing;if(!L.width||!L.height||!e.width)return;let r=Object.keys(this.flow.nodes).find(i=>this._starts(i)),M=r&&e.nodes.get(r)||{x:0,y:0},t=C?{...L,height:L.height-_6}:L,o=P7(t,e,M,this.narrow,C);this.view={...o,y:o.y+L.top}}get _space(){let{width:C,height:L}=this._stage.getBoundingClientRect(),e=this.editing&&!this.narrow?b6:0;return{width:C,height:L-e,top:e}}fitAll(){this._fit(!0)}_starts(C){let L=this.flow.nodes[C];return!!(L&&b(L).starts)}zoomAt(C,L){let e=this._stage.getBoundingClientRect();this._untouched=!1,this.view=B7(this.view,C,{x:L.x-e.x,y:L.y-e.y})}zoomMiddle(C){let{x:L,y:e,width:r,height:M}=this._stage.getBoundingClientRect();this.zoomAt(C,{x:L+r/2,y:e+M/2})}pan(C,L){this._untouched=!1,this.view={...this.view,x:this.view.x+C,y:this.view.y+L}}toggle(C){let L=this.shown.filter(e=>e!==C);this.shown=L.length<this.shown.length?L:[...L,C],F2("overlays",this.shown)}toggleSnap(){this.snapping=!this.snapping,F2("snap",this.snapping?["on"]:[])}nodeAt(C){return(C instanceof Element?C.closest(".node, .pills, .input"):null)?.dataset.id}nodeUnder({x:C,y:L}){return this.nodeAt(this.renderRoot.elementFromPoint(C,L))}inside({x:C,y:L}){let e=this._stage.getBoundingClientRect(),{view:r}=this;return{x:(C-e.x-r.x)/r.zoom,y:(L-e.y-r.y)/r.zoom}}connect(C){let L=this.from;this.from=this.pointer=void 0,!(!L||!C||C===L.from||this._starts(C))&&this.tell("connected",{from:L.from,port:L.port,to:C})}tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}_remove(){let C=this._link;this._link=void 0,C&&this.tell("disconnected",C)}_key(C){C.key==="Escape"&&(this.from=this._link=void 0),!(!this._link||C.key!=="Delete"&&C.key!=="Backspace")&&(C.preventDefault(),this._remove())}_down(C){if(!(C.pointerType==="mouse"&&C.button!==0)){if(this._pointers.set(C.pointerId,x1(C)),this._pointers.size>1){this._gesture?.stop?.(),this.from=this.pointer=void 0,this._gesture=J7(this);return}this._pressed=x1(C),this._dragging=!1;for(let L of X7)if(this._gesture=L(this,C))break;this.from&&(this._link=void 0)}}_drag(C){let L=this._pointers.get(C.pointerId);if(!L)return;let e=x1(C);if(!this._dragging&&this._pressed){if(Math.hypot(e.x-this._pressed.x,e.y-this._pressed.y)<w6)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}this._pointers.set(C.pointerId,e);let r=[...this._pointers].find(([M])=>M!==C.pointerId)?.[1];this._gesture?.move(e,L,r)}_up(C){this._pointers.delete(C.pointerId)&&(this._gesture?.end?.(C.type==="pointerup"?x1(C):void 0),this._gesture=this._pointers.size?y5(this,C):void 0)}_clickEmpty(C){this._click(C)}_stopConnecting(){this.from=void 0}_click(C,L){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this.from){this.connect(L);return}if(L&&this.editing&&(C.shiftKey||C.ctrlKey||C.metaKey)){let e=this.selected.filter(M=>M!==L),r=e.length===this.selected.length;this.tell("node-selected",r?[...e,L]:e);return}this.tell("node-selected",L?[L]:[])}show(C){let L=this.drawing.nodes.get(C);if(!L||this._pointers.size)return;this._stage.scrollTo(0,0);let e=this._space,{x:r,y:M}=E7({...this.view,y:this.view.y-e.top},L,e);(r||M)&&this.pan(r,M)}render(){let{x:C,y:L,zoom:e}=this.view,r=this.drawing,M=new Set(this.run?.links.map(p=>p.join(" "))),t=r.links.map(p=>({...p,taken:M.has(`${p.from} ${p.port} ${p.to}`)}));t.sort((p,u)=>Number(p.taken)-Number(u.taken));let o=new Set(r.links.map(p=>`${p.from} ${p.port}`)),i=r.exits.filter(({from:p,port:u})=>u!=="next"&&(o.has(`${p} ${u}`)||this.editing&&u!=="on_error")),a=p=>p.from===this._link?.from&&p.port===this._link.port&&p.to===this._link.to,A=t.find(a),m=A&&e4(A.path);return d`
      <div
        class=${X({stage:!0,traced:!!this.run,connecting:!!this.from})}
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
          ${r.frames?.map(p=>this._frame(p))}
          <svg
            class="links"
            width=${r.width}
            height=${r.height}
            aria-hidden="true"
          >
            ${C4}
            ${t.map(p=>H4(p,p===A,!this.editing))}
            ${this.editing?t.map(p=>V4(p,this._choose)):x}
            ${L4(this.from,this.pointer,this.narrow)}
          </svg>
          ${i.map(({label:p,port:u,from:h})=>d`
              <span class="label" style="left:${p.x}px;top:${p.y}px">
                ${this._text(t3(this.flow.nodes[h],u))}
              </span>
            `)}
          ${I0(r.nodes,([p])=>p,([p,u])=>this._node(p,u))}
          ${this.editing?r.exits.map(p=>this._dot(p)):x}
          ${this.editing?r.inputs.map(p=>this._input(p)):x}
          ${A&&m?j7(m,this._text("disconnect",{name:this._name(A.to)}),()=>this._remove()):x}
          ${this.box?B6(this.box):x}
        </div>
      </div>
      ${this.editing&&!r.nodes.size?d`<div class="hint words card" role="status">
              ${this._text("new_flow_help")}
            </div>`:x}
      ${this.from?d`
              <div class="hint card" role="status">
                ${this._text("connect_to",{name:this._name(this.from.from)})}
                <button
                  class="round"
                  title=${this._text("cancel")}
                  aria-label=${this._text("cancel")}
                  @click=${this._stopConnecting}
                >
                  ${y(r1)}
                </button>
              </div>
            `:x}
      ${this._overlays(!1)} ${this._openValue()}
      <flow-actions
        class="zoom card"
        .language=${this.hass.language}
        .groups=${z7}
        .context=${this}
      ></flow-actions>
    `}_valuesOf(C){let L=this.flow.nodes[C];if(!L?.enabled)return;let e=b(L).values?.(this.hass,L.config);return e?.values.length?e:void 0}_pills(C,L){let e=this._valuesOf(C),r=m3(this.hass,C,this.flow.nodes[C]),M=(o,i)=>{if(this._dragging||o.shiftKey||o.ctrlKey||o.metaKey){this._click(o,C);return}o.stopPropagation(),this._link=void 0,i.name===r.name&&this.tell("node-selected",[C]),this._open={id:C,value:i,anchor:o.currentTarget}},t=this._open?.id===C?this._open.value.name:void 0;return t4({id:C,place:L,title:r,...e,open:t,click:M})}_openValue(){if(!this._open)return x;let{id:C,value:L,anchor:e}=this._open,r=this.flow.nodes[C],t=[...r?[m3(this.hass,C,r)]:[],...this._valuesOf(C)?.values??[]].find(({name:a})=>a===L.name)??L,o=({detail:a})=>this.tell("node-changed",{id:C,config:a}),i=()=>{this._open?.anchor===e&&(this._open=void 0)};return i5(e,d`
        <flow-value
          .hass=${this.hass}
          .value=${t}
          .anchor=${e}
          @changed=${o}
          @closed=${i}
        ></flow-value>
      `)}_overlays(C){return O5.filter(L=>this.shown.includes(L.name)&&!!L.behind===C&&!(L.wide&&this.narrow)).map(L=>L.render(this._overlayContext))}get _overlayContext(){let{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o}=this;return{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o,size:this._size,centerOn:i=>{this._untouched=!1,this.view=R7(this.view,i,this._size)}}}_name(C){return Q(C,this.flow.nodes[C])}_dot(C){let{from:L,port:e}=C,r=this._text("connect",{name:this._name(L),port:this._text(t3(this.flow.nodes[L],e))}),M=this.from?.from===L&&this.from.port===e;return G7(C,r,M,()=>{this._dragging=!1,this.from=C})}_input(C){let L=e=>this._click(e,C.to);return Q7(C,this.from?.from===C.to,L)}_frame(C){let{x:L,y:e,width:r,height:M}=C;return d`
      <section
        class="frame"
        data-id=${C.id}
        style="left:${L}px;top:${e}px;width:${r}px;height:${M}px"
      >
        ${this.head?.(C)}
      </section>
    `}_node(C,L){let e=this.flow.nodes[C];if(!e)return x;let r=this.editing&&!this.narrow,M=r4(this.hass,{id:C,node:e,place:L,run:this.run,selected:this.selected.includes(C),named:r,pills:r&&!!this._valuesOf(C),refused:!!this.from&&(this._starts(C)||this.from?.from===C),click:t=>this._click(t,C),focus:()=>this.show(C)});return d`${M}${r?this._pills(C,L):x}`}};E.styles=[B,o4],n([s({attribute:!1})],E.prototype,"hass",2),n([s({attribute:!1})],E.prototype,"flow",2),n([s({attribute:!1})],E.prototype,"run",2),n([s({attribute:!1})],E.prototype,"draw",2),n([s({attribute:!1})],E.prototype,"head",2),n([s({attribute:!1})],E.prototype,"selected",2),n([s({type:Boolean,reflect:!0})],E.prototype,"narrow",2),n([s({type:Boolean,reflect:!0})],E.prototype,"editing",2),n([g()],E.prototype,"from",2),n([g()],E.prototype,"pointer",2),n([g()],E.prototype,"box",2),n([g()],E.prototype,"view",2),n([g()],E.prototype,"shown",2),n([g()],E.prototype,"snapping",2),n([g()],E.prototype,"_size",2),n([g()],E.prototype,"_link",2),n([g()],E.prototype,"_open",2),n([K(".stage")],E.prototype,"_stage",2),n([K("flow-value")],E.prototype,"_window",2),n([K(".remove")],E.prototype,"_removeButton",2),E=n([f("flow-canvas")],E);var Y1=class extends S{constructor(){super(...arguments);this.cards=[]}render(){let{context:C}=this;return this.cards.map(L=>L.shows?.(C)??!0?L.render(C):x)}};Y1.styles=[B,p1,P1],n([s({attribute:!1})],Y1.prototype,"cards",2),n([s({attribute:!1,hasChanged:()=>!0})],Y1.prototype,"context",2),Y1=n([f("flow-cards")],Y1);var w5={label:"yaml",icon:H0,run:V=>V.yaml()};var N2=["trigger","condition","action"];var R1=V=>V.layout;function b5(V,H){let C=V;for(let L=2;C in H;L++)C=`${V}_${L}`;return C}var k5=(V,H)=>({type:Q1(V).type,enabled:V.enabled!==!1,links:H,config:V});var a2={x:340,y:160};function T6(V,H){let{type:C,nameOf:L}=Q1(V),e=V.alias??V[C],M=(typeof e=="string"&&e?e:L?.(V)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);return b5(M||C,H)}function R6(V,H){let C=Object.values(R1(V)??{}),L=H&&R1(V)?.[H],[e,r]=L?[L[0]+a2.x,L[1]]:[Math.min(0,...C.map(t=>t[0])),Math.max(-a2.y,...C.map(t=>t[1]))+a2.y],M=r;for(;C.some(t=>Math.abs(t[0]-e)<240&&Math.abs(t[1]-M)<100);)M+=a2.y;return[e,M]}function i4(V,H,C){let L=T6(H,V.nodes),e=k5(Q1(H).clean?.(H)??H,{}),r={...V.nodes,[L]:e},M=C===void 0?void 0:V.nodes[C],t;if(C!==void 0&&M&&!b(e).starts){t=C;let a=M2(M).slice(0,b(M).twoSided?2:1).find(A=>!M.links[A]?.length);a&&(r[C]={...M,links:{...M.links,[a]:[L]}})}let o=V.layout&&{...V.layout,[L]:R6(V,t)};return{flow:{...V,nodes:r,layout:o},id:L}}function l3(V,H){return Object.fromEntries(Object.entries(V).map(([C,L])=>{if(!Object.values(L.links).some(r=>r.some(M=>H.includes(M))))return[C,L];let e=Object.entries(L.links).map(([r,M])=>[r,M.filter(t=>!H.includes(t))]);return[C,{...L,links:Object.fromEntries(e)}]}))}var a4=(V,H)=>Object.entries(V.nodes).some(([C,L])=>Object.values(L.links).some(e=>H.includes(C)?e.length>0:e.some(r=>H.includes(r))));function A4(V,H){let C=l3(V.nodes,H);for(let L of H)C[L]={...C[L],links:{}};return{...V,nodes:C}}function A2(V,H){let C=L=>Object.fromEntries(Object.entries(L).filter(([e])=>!H.includes(e)));return{...V,nodes:l3(C(V.nodes),H),layout:V.layout&&C(V.layout)}}function _5(V,H,C){let L=k5(C,{});for(let e of M2(L)){let r=V.nodes[H].links[e];r&&(L.links[e]=r)}return{...V,nodes:{...V.nodes,[H]:L}}}function W2(V,H,C=V.selected.length===1?V.selected[0]:void 0){let{session:L,select:e,text:r}=V;for(let M of H){let t=Q1(M).refuses?.(M);if(L.set({error:t&&r("edit_tree",{name:t})}),t)return;let{flow:o,id:i}=i4(L.draft,M,C);L.change(o),C=i,e([i])}}function P5(V,H,C){let{session:L}=V,[e,...r]=C;if(!e){L.change(A2(L.draft,[H]));return}L.change(_5(L.draft,H,e),`settings ${H}`),r.length&&W2(V,r,H)}var n4={label:"add_node",icon:k1,menu(V){let{addWith:H,text:C}=V;return[...N2.map(L=>{let{label:e,icon:r,color:M}=b({type:L});return{label:C(e),icon:r,color:M,run:()=>H(L)}}),...l5.flatMap(({add:L,icon:e,color:r})=>L?{label:C(L.label),icon:e,color:r,run:()=>W2(V,[L.config])}:[])]}};var s3=(V,H)=>({...V,layout:{...V.layout,...H}});function E1(V,H,C,L){let e=R1(V);if(!e)return V;let r=C==="x"?0:1,M=L(...H.map(o=>e[o][r])),t=H.map(o=>{let[i,a]=e[o];return[o,C==="x"?[M,a]:[i,M]]});return s3(V,Object.fromEntries(t))}var d4={label:"align_bottom",icon:G3,shortcuts:["ctrl+shift+arrowdown"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(E1(H,C,"y",Math.max))};var p4={label:"align_left",icon:z3,shortcuts:["ctrl+shift+arrowleft"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(E1(H,C,"x",Math.min))};var m4={label:"align_right",icon:U3,shortcuts:["ctrl+shift+arrowright"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(E1(H,C,"x",Math.max))};var l4={label:"align_top",icon:Q3,shortcuts:["ctrl+shift+arrowup"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(E1(H,C,"y",Math.min))};var s4={label:"arrange",icon:t0,hidden:({narrow:V})=>V,enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:V=>V.arrange()};var E6=40;function n2(V,H){let C={};for(let e of H){let r=V.nodes[e],M=Object.entries(r.links).map(([t,o])=>[t,o.filter(i=>H.includes(i))]);C[e]={...r,links:Object.fromEntries(M)}}let L=R1(V);return{nodes:C,places:L&&Object.fromEntries(H.map(e=>[e,L[e]]))}}function B5(V,H){let C={...V.nodes},L=new Map;for(let r of Object.keys(H.nodes)){let M=r in C?b5(r.replace(/_\d+$/,""),C):r;L.set(r,M),C[M]=H.nodes[r]}for(let[r,M]of L){let t=Object.entries(H.nodes[r].links).map(([o,i])=>[o,i.map(a=>L.get(a))]);C[M]={...H.nodes[r],links:Object.fromEntries(t)}}let e=V.layout&&{...V.layout,...$6(V,H,L)};return{flow:{...V,nodes:C,layout:e},ids:[...L.values()]}}function $6(V,H,C){let L=new Set(Object.values(R1(V)??{}).map(String)),e=Object.keys(H.nodes).map((t,o)=>[t,H.places?.[t]??[0,o*a2.y]]),r=0,M=([t,o])=>[t+r,o+r];for(;e.some(([,t])=>L.has(String(M(t))));)r+=E6;return Object.fromEntries(e.map(([t,o])=>[C.get(t),M(o)]))}var x3,$1={get part(){return x3},set part(V){x3=V},get size(){return Object.keys(x3?.nodes??{}).length}};var x4={label:"copy",icon:H5,shortcuts:["ctrl+c"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){$1.part=n2(H,C),V.set({})}};var v4={label:"cut",icon:V0,shortcuts:["ctrl+x"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){$1.part=n2(H,C),V.change(A2(H,C))}};var u4={label:"disconnect_nodes",icon:A0,shortcuts:["ctrl+shift+d"],enabled:({draft:V,selected:H})=>a4(V,H),run:({session:V,draft:H,selected:C})=>V.change(A4(H,C))};var c4={label:"duplicate",icon:L0,shortcuts:["ctrl+d"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C,select:L}){let{flow:e,ids:r}=B5(H,n2(H,C));V.change(e),L(r)}};var Z4={label:"paste",icon:e0,shortcuts:["ctrl+v"],count:()=>$1.size,enabled:()=>$1.size>0,run({session:V,draft:H,select:C}){let{flow:L,ids:e}=B5(H,$1.part);V.change(L),C(e)}};var S4={label:"redo",icon:x0,shortcuts:["ctrl+shift+z","ctrl+y"],enabled:({session:V})=>V.canRedo,run:({session:V})=>V.redo()};var h4={label:"remove_node",icon:V5,shortcuts:["delete","backspace"],danger:!0,enabled:({selected:V})=>V.length>0,run:({session:V,draft:H,selected:C})=>V.change(A2(H,C))};var f4={label:"run_nodes",icon:C2,shortcuts:["ctrl+enter"],enabled:({draft:V,selected:H})=>H.length>0&&H.every(C=>b(V.nodes[C]).runs),async run({hass:V,session:H,draft:C,selected:L,notify:e,text:r}){let M=L.map(o=>{let{enabled:i,...a}=C.nodes[o].config;return a}),t=L.map(o=>Q(o,C.nodes[o])).join(", ");H.set({error:void 0});try{await V.callWS({type:"execute_script",sequence:M}),e(r("run_nodes_done",{name:t}))}catch(o){W("the nodes failed",o),H.set({error:r("run_nodes_failed",{name:t,error:F(o,V)})})}}};var g4={label:"select_all",icon:c0,shortcuts:["ctrl+a"],enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:({draft:V,select:H})=>H(Object.keys(V.nodes))};function O4({draft:V,selected:H}){let C=H.filter(L=>V.nodes[L].enabled).length;return C===H.length?"on":C?"both":"off"}var y4={label:V=>({on:"disable",off:"enable",both:"toggle"})[O4(V)],icon:V=>({on:q3,off:Y3,both:f0})[O4(V)],shortcuts:["ctrl+e"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){let L=H;for(let e of C){let{enabled:r,...M}=L.nodes[e].config;L=_5(L,e,L.nodes[e].enabled?{...M,enabled:!1}:M)}V.change(L)}};var w4={label:"undo",icon:g0,shortcuts:["ctrl+z"],enabled:({session:V})=>V.canUndo,run:({session:V})=>V.undo()};var b4=[[n4],[w4,S4],[f4],[g4],[c4,x4,v4,Z4],[u4,y4],[p4,m4,l4,d4,s4],[w5],[h4]];var k4={shows:({session:V,running:H})=>V.rebuilt&&H,render:({text:V})=>d`<section class="card" role="status">${V("edit_busy")}</section>`};var _4=({session:V,flow:H,text:C})=>V.outdated(H)?C("edit_changed"):V.error,P4={shows:V=>!!_4(V),render:V=>d`<section class="card error" role="alert">
      ${_4(V)}
    </section>`};var B4={shows:({session:V})=>V.leaving,render:({session:V,leave:H,text:C})=>{let L=()=>V.set({leaving:!1});return d`
      <section class="card" role="alert">
        <p>${C("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${H}>${C("edit_discard")}</button>
          <button class="main" @click=${L}>${C("edit_continue")}</button>
        </div>
      </section>
    `}};var v1=class extends S{constructor(){super(...arguments);this.heading="";this.subheading="";this.close="";this.chosen=!1;this.narrow=!1}_close(){this.dispatchEvent(new CustomEvent("closed"))}render(){return d`
      <header>
        ${this.close?d`
                <button
                  class="round"
                  title=${this.close}
                  aria-label=${this.close}
                  @click=${this._close}
                >
                  ${y(r1)}
                </button>
              `:x}
        <div class="names">
          <h2>${this.heading}</h2>
          ${this.subheading?d`<p>${this.subheading}</p>`:x}
        </div>
      </header>
      <div class="content"><slot></slot></div>
    `}};v1.styles=[B,O`
      /* The menu of Home Assistant is placed in here too, see flow-settings.ts. */
      :host {
        position: relative;
        display: flex;
        flex: 1 1 0;
        flex-direction: column;
        min-height: 0;
        overflow: hidden;
        border: 1px solid var(--line);
        border-radius: var(
          --ha-dialog-border-radius,
          var(--ha-border-radius-2xl, 20px)
        );
        background: var(--card);
      }
      :host([chosen]) {
        border: 2px solid var(--busy);
      }
      :host([narrow]) {
        border: none;
        border-radius: 0;
      }
      header {
        display: flex;
        flex: none;
        align-items: center;
        min-height: 68px;
        padding: 0 56px 0 8px;
      }
      .round {
        flex: none;
        width: 48px;
        height: 48px;
        margin-right: 4px;
      }
      .names {
        min-width: 0;
      }
      .names:first-child {
        padding-left: 8px;
      }
      h2,
      p {
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      h2 {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
      }
      p {
        color: var(--quiet);
      }
      .content {
        flex: 1;
        min-height: 0;
        padding: 0 16px 32px;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
    `],n([s()],v1.prototype,"heading",2),n([s()],v1.prototype,"subheading",2),n([s()],v1.prototype,"close",2),n([s({type:Boolean,reflect:!0})],v1.prototype,"chosen",2),n([s({type:Boolean,reflect:!0})],v1.prototype,"narrow",2),v1=n([f("flow-frame")],v1);var T4={name:"alias",required:!0,selector:()=>({text:{}})};var R4={name:"description",selector:()=>({text:{multiline:!0}})};var d2=(V,H,C)=>({select:{mode:"dropdown",options:C.map(L=>({value:L,label:V(`${H}_${L}`)}))}}),T5=V=>({number:{min:1,max:V,mode:"box"}});var E4={name:"initial_state",usual:"last",more:!0,selector:V=>d2(V,"initial_state",["last","on","off"]),read:V=>V?"on":"off",write:V=>V==="on"};var F6=["silent","debug","info","warning","error","critical"],$4={name:"max_exceeded",usual:"warning",more:!0,selector:V=>d2(V,"max_exceeded",F6),read:V=>String(V).toLowerCase()};var F4={name:"max_steps",usual:1e3,more:!0,selector:()=>T5(1e5)};var D4={name:"max",usual:10,shows:V=>V.mode==="queued"||V.mode==="parallel",selector:()=>T5(100)};var N4={name:"mode",usual:"single",selector:V=>d2(V,"mode",["single","restart","queued","parallel"])};var W4={name:"trigger_variables",more:!0,selector:()=>({object:{}})};var R5=[T4,R4,N4,D4,E4,$4,F4,W4];var D6=new Map(R5.map(V=>[V.name,V]));function v3(V){let H={...V};for(let{name:C,usual:L,read:e}of R5)C in H?H[C]=e?e(H[C]):H[C]:L!==void 0&&(H[C]=L);return H}function I4(V,H){let C=v3(V),L={...V};for(let e of new Set([...Object.keys(C),...Object.keys(H)])){let r=H[e];if(r===C[e])continue;let{usual:M,write:t}=D6.get(e)??{};r==null||r===""||r===M?delete L[e]:L[e]=t?t(r):r}return L}function z4(V,H){let C=R5.filter(e=>e.shows?.(V)??!0),L=({name:e,required:r,selector:M})=>({name:e,selector:M(H),...r&&{required:r}});return[...C.filter(({more:e})=>!e).map(L),{name:"",type:"expandable",flatten:!0,title:H("property_more"),schema:C.filter(({more:e})=>e).map(L)}]}var U4=(V,H)=>V?H(`property_${V}`):"";var p2=class extends S{constructor(){super(...arguments);this.properties={};this._say=C=>l(this.hass.language,C);this._label=({name:C})=>U4(C,this._say)}_changed(C){C.stopPropagation();let L=I4(this.properties,C.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:L}))}render(){let C=v3(this.properties);return d`
      <ha-form
        .hass=${this.hass}
        .data=${C}
        .schema=${z4(C,this._say)}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>
    `}};n([s({attribute:!1})],p2.prototype,"hass",2),n([s({attribute:!1})],p2.prototype,"properties",2),p2=n([f("flow-properties")],p2);var G4={shows:({selected:V})=>!V.length,render(V){let{hass:H,draft:C,session:L,text:e}=V,r=({detail:M})=>{let t=String(M.alias??C.flow_id);L.change({...C,alias:t,properties:M},"properties")};return d`
      <flow-frame .heading=${e("properties")} ?narrow=${V.narrow}>
        <flow-properties
          .hass=${H}
          .properties=${C.properties}
          @properties=${r}
        ></flow-properties>
        ${L.deleting?W6(V):C.flow_id?N6(V):x}
      </flow-frame>
    `}},N6=({session:V,text:H})=>{let C=()=>V.set({deleting:!0});return d`
    <button class="plain remove" ?disabled=${V.saving} @click=${C}>
      ${y(V5)} ${H("delete_flow")}
    </button>
  `},W6=({flow:V,session:H,remove:C,text:L})=>{let e=()=>H.set({deleting:!1});return d`
    <div role="alert">
      <p>${L("delete_sure",{name:V.alias})}</p>
      <div class="start">
        <button class="plain" @click=${e}>${L("cancel")}</button>
        <button class="plain remove" @click=${C}>
          ${L("delete_yes")}
        </button>
      </div>
    </div>
  `};var F1=class extends S{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:L,...e}=this.config;return C?{alias:C,...e}:e}}}render(){return[this._name,...this.fields].map(({label:C,selector:L,value:e,change:r})=>{let M=t=>{t.stopPropagation();let o=[r(t.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:o}))};return d`
          <ha-selector
            .hass=${this.hass}
            .label=${l(this.hass.language,C)}
            .selector=${L}
            .value=${e}
            .required=${!1}
            @value-changed=${M}
          ></ha-selector>
        `})}};F1.styles=O`
    :host {
      display: block;
    }
  `,n([s({attribute:!1})],F1.prototype,"hass",2),n([s({attribute:!1})],F1.prototype,"config",2),n([s({attribute:!1})],F1.prototype,"fields",2),F1=n([f("flow-fields")],F1);var Q4=".buttons ha-button",I6=60,j4=V=>new Promise(H=>{setTimeout(H,V)}),z6=".buttons, .handle { display: none !important; }",U6=`
  [slot="leading-icon"], [slot="header"] { display: none !important; }
  ha-card { position: static !important; border: none !important;
    border-radius: 0 !important; background: none !important; box-shadow: none !important; }
  ha-expansion-panel { position: static !important;
    --expansion-panel-summary-padding: 0 !important; }
`,G6=".top { position: absolute; z-index: 1; top: 10px; right: 8px; }",Q6=".card-content.card { padding: 0 !important; }";function E5(V,H){let C=document.createElement("style");C.textContent=H,V.shadowRoot?.append(C)}var i1=class extends S{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}updated(C){this._row&&C.has("config")&&setTimeout(()=>{this._prepare()},50)}async _find(C){for(let L=0;L<I6&&this.isConnected;L++){let e=this._selector?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(e?.shadowRoot?.querySelector(C))return e;await j4(50)}}async _prepare(){if(!this.config)return;let C=`ha-automation-${this.kind}-row`,L=await this._find(C),e=L?.shadowRoot.querySelector(C);if(!L||!e){this._missing=!customElements.get("ha-selector");return}if(e===this._row)return;this._row||E5(L,z6),this._row=e,L.expandAll?.(),await j4(0);let r=e.shadowRoot?.querySelector("ha-expansion-panel");if(!r)return;E5(e,U6),E5(r,G6);let M=r.querySelector(`ha-automation-${this.kind}-editor`);M&&E5(M,Q6),r.noCollapse=!0}async pressAdd(){let C=await this._find(Q4);return C?.shadowRoot.querySelector(Q4).click(),!!C}_changed(C){C.stopPropagation();let L=C.detail.value??[];this.dispatchEvent(new CustomEvent("configs",{detail:L}))}render(){return this._missing?this.config?d`<p>${l(this.hass.language,"edit_no_settings")}</p>`:x:d`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${this._changed}
      ></ha-selector>
    `}};i1.styles=O`
    :host {
      display: block;
    }
  `,n([s({attribute:!1})],i1.prototype,"hass",2),n([s()],i1.prototype,"kind",2),n([s({attribute:!1})],i1.prototype,"config",2),n([s({type:Boolean})],i1.prototype,"narrow",2),n([g()],i1.prototype,"_missing",2),n([K("ha-selector")],i1.prototype,"_selector",2),i1=n([f("flow-settings")],i1);function K4(V,H){let{config:C}=H,{editor:L,label:e}=b(H),r=l(V.language,e);if(typeof L=="function")return r;let M=`${L}s`,t=M==="triggers"?C.trigger??C.platform:M==="conditions"?C.condition:C.action??C.service;if(typeof t=="string"){let A=M==="actions"?b2(V,t):e3(V,M,t);if(A)return A}let o=typeof t=="string"?[t]:Object.keys(C),i=`ui.panel.config.automation.editor.${M}.type`;return o.map(A=>V.localize?.(`${i}.${A}.label`)).find(Boolean)??(typeof t=="string"?t:r)}function m2(V,H){let{editor:C,label:L}=b(H);return[typeof C=="function"?"":l(V.language,L),H.enabled?"":l(V.language,"disabled")].filter(Boolean).join(" \xB7 ")}var q4={shows:({selected:V})=>V.length===1,render(V){let H=V.selected[0];return i5(H,j6(V,H))}};function j6(V,H){let{hass:C,narrow:L,draft:e,select:r,text:M}=V,t=e.nodes[H],{editor:o}=b(t),i=()=>r([]),a=A=>P5(V,H,A.detail);return d`
    <flow-frame
      chosen
      ?narrow=${L}
      .heading=${K4(C,t)}
      .subheading=${m2(C,t)}
      .close=${M("close")}
      @closed=${i}
    >
      ${typeof o=="function"?d`
              <flow-fields
                .hass=${C}
                .config=${t.config}
                .fields=${o(t.config)}
                @configs=${a}
              ></flow-fields>
            `:d`
              <flow-settings
                .hass=${C}
                .kind=${o}
                .config=${t.config}
                .narrow=${L}
                @configs=${a}
              ></flow-settings>
            `}
    </flow-frame>
  `}var Y4={shows:({selected:V})=>V.length>1,render:({selected:V,narrow:H,select:C,text:L})=>{let e=()=>C([]);return d`
      <flow-frame
        chosen
        ?narrow=${H}
        .heading=${L("selected",{count:V.length})}
        .close=${L("close")}
        @closed=${e}
      >
        <p class="hint">${L("selected_help")}</p>
      </flow-frame>
    `}};var X4=[B4,P4,k4,q4,Y4,G4];function J4(V,{from:H,port:C,to:L},e){let r=V.nodes[H],M=(r.links[C]??[]).filter(o=>o!==L),t={...r.links,[C]:e?[...M,L]:M};return{...V,nodes:{...V.nodes,[H]:{...r,links:t}}}}var D1=class extends S{constructor(){super(...arguments);this.narrow=!1}async open(C){let L=N2.indexOf(C);return await this._all[L]?.pressAdd()??!1}_added(C){this.dispatchEvent(new CustomEvent("configs",{detail:C.detail}))}render(){return N2.map(C=>d`
        <flow-settings
          .hass=${this.hass}
          .kind=${C}
          .narrow=${this.narrow}
          @configs=${this._added}
        ></flow-settings>
      `)}};D1.styles=O`
    :host {
      display: none;
    }
  `,n([s({attribute:!1})],D1.prototype,"hass",2),n([s({type:Boolean})],D1.prototype,"narrow",2),n([W3("flow-settings")],D1.prototype,"_all",2),D1=n([f("flow-adder")],D1);var $5=class{constructor(H){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.undone=[];this.version="";this.saved=!1;this.changed=H}get canUndo(){return this.history.length>0}get canRedo(){return this.undone.length>0}get rebuilt(){let[H,C]=[this.draft,this.original];return H?.nodes!==C?.nodes||H?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(H){return!this.saving&&H.nodes!==this.shown}create(H,C,L){this.shown=H.nodes,this.original=this.draft={...H,alias:C,layout:L,properties:{alias:C}},this.changed()}async open(H,C,L,e){try{let{flow_id:r}=C,M=await H.callWS({type:"flow/config",flow_id:r});if(e().nodes!==C.nodes){W("not editing, the flow changed in the meantime");return}let t=Object.fromEntries(Object.entries(C.nodes).map(([i,a])=>[i,{...a,config:M.nodes[i]}]));this.version=M.version,this.shown=C.nodes;let{properties:o}=M;this.original=this.draft={...C,nodes:t,layout:L,properties:o}}catch(r){W("cannot edit",r),this.error=F(r,H)}this.changed()}close(H=!1){H&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.undone=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(H,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft],W(C??"change",Object.keys(H.nodes))),this.undone=[],this.subject=C,this.error=void 0,this.draft=H,this.changed()}place(H){this.draft&&(this.draft={...this.draft,layout:H}),this.changed()}undo(){this._swap(this.history,this.undone)}redo(){this._swap(this.undone,this.history)}_swap(H,C){let L=H.pop();L&&(C.push(this.draft),this.draft=L,this.subject=this.error=void 0,this.changed())}set(H){Object.assign(this,H),this.changed()}async save(H,C){let L=this.draft;if(L.flow_id&&!this.dirty){W("nothing to save"),this.close();return}if(!Object.values(L.nodes).some(M=>b(M).starts)){this.set({error:l(H.language,"new_flow_help")});return}let{flow_id:e}=L,r=this._change(C);return this.leaving=!1,this._send(H,"edit_failed",async()=>{if(!e)return(await H.callWS({type:"flow/create",...r})).flow_id;await H.callWS({type:"flow/save",flow_id:e,version:this.version,...r}),this.saved=!0})}async yaml(H,{flow_id:C},L){let e=this.draft&&(this.dirty||!C);return(await H.callWS({type:"flow/yaml",...C&&{flow_id:C},...e&&C&&{version:this.version},...e&&this._change(L)})).yaml}async remove(H){let{flow_id:C}=this.draft;return this.deleting=!1,await this._send(H,"delete_failed",async()=>(await H.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}_change(H){return{nodes:this._changedNodes(),properties:this.draft.properties,...H&&{layout:H}}}_changedNodes(){let H=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:L,config:e}])=>[C,e===H[C]?.config?{links:L}:{links:L,settings:e}]))}async _send(H,C,L){this.saving=!0,this.error=void 0,this.changed();try{return await L()}catch(e){W(C,e),this.saving=!1,this.error=l(H.language,C,{error:F(e,H)}),this.changed();return}}};var C9=10,l2=class extends S{constructor(){super();this.active=!1;this.addEventListener("pointerdown",L=>{this.setPointerCapture(L.pointerId),this.active=!0,L.preventDefault()}),this.addEventListener("pointermove",L=>{this.active&&this._tell(this._right-L.clientX)});let C=()=>{this.active=!1};this.addEventListener("pointerup",C),this.addEventListener("pointercancel",C),this.addEventListener("dblclick",()=>this._tell()),this.addEventListener("keydown",L=>{let e={ArrowLeft:C9,ArrowRight:-C9}[L.key];e&&(L.preventDefault(),L.stopPropagation(),this._tell(this._side.offsetWidth+e))})}connectedCallback(){super.connectedCallback(),this.tabIndex=0,this.setAttribute("role","separator"),this.setAttribute("aria-orientation","vertical")}get _side(){return this.getRootNode().host}get _right(){return this._side.getBoundingClientRect().right}_tell(C){let L=C&&Math.round(C);this.dispatchEvent(new CustomEvent("resized",{detail:L}))}render(){return d`<div></div>`}};l2.styles=[B,O`
      :host {
        position: absolute;
        z-index: 1;
        top: 36px;
        bottom: 28px;
        left: -11px;
        display: flex;
        justify-content: center;
        width: 24px;
        outline: none;
        cursor: ew-resize;
        touch-action: none;
      }
      div {
        width: 4px;
        border-radius: 2px;
        background: var(--busy);
        opacity: 0;
        transition: opacity 0.18s ease-in-out;
      }
      :host([active]) div,
      :host(:focus-visible) div {
        opacity: 1;
      }
    `],n([s({type:Boolean,reflect:!0})],l2.prototype,"active",2),l2=n([f("flow-resize")],l2);var N1=class extends S{constructor(){super(...arguments);this.language="en";this.narrow=!1;this._width=Number($2("sidebar")[0])||void 0}willUpdate(){this.toggleAttribute("sized",!!this._width),this._width&&this.style.setProperty("--sidebar",`${this._width}px`)}_resized({detail:C}){this._width=C,F2("sidebar",C?[String(C)]:[])}render(){return d`
      ${this.narrow?x:d`
              <flow-resize
                title=${l(this.language,"resize")}
                @resized=${this._resized}
              ></flow-resize>
            `}
      <slot></slot>
    `}};N1.styles=O`
    /* When nobody chose a width, the toolbar has to fit next to it on one line. */
    :host {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex: none;
      flex-direction: column;
      gap: 12px;
      width: clamp(375px, calc(100% - 780px), 500px);
      padding: 16px 12px 9px 0;
      background: var(--primary-background-color, #fafafa);
    }
    :host([sized]) {
      width: clamp(375px, var(--sidebar), calc(100% - 350px));
    }
    :host([narrow]) {
      flex: 2;
      gap: 0;
      width: auto;
      min-height: 0;
      padding: 0;
      overflow: hidden;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
  `,n([s()],N1.prototype,"language",2),n([s({type:Boolean,reflect:!0})],N1.prototype,"narrow",2),n([g()],N1.prototype,"_width",2),N1=n([f("flow-side")],N1);function s2(V,{entity_id:H,alias:C}){let L=V.states[H]?.state,e=r=>{let{checked:M}=r.target,t=M?"turn_on":"turn_off";V.callService("flow",t,{},{entity_id:H})};return d`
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
  `}async function H9(V,H){if(navigator.clipboard)try{return await navigator.clipboard.writeText(V),!0}catch{}return getSelection()?.selectAllChildren(H),document.execCommand("copy")}var a1=class extends S{constructor(){super(...arguments);this.yaml="";this.unsaved=!1;this._answer="copy"}firstUpdated(){this._dialog.showModal()}_close(){this._dialog.close()}_closed(){this.dispatchEvent(new CustomEvent("closed"))}_click(C){C.target===this._dialog&&this._close()}async _copy(){let C=await H9(this.yaml,this._pre);this._answer=C?"yaml_copied":"yaml_not_copied"}render(){let{language:C}=this.hass,L=l(C,"close");return d`
      <dialog
        aria-labelledby="title"
        @close=${this._closed}
        @click=${this._click}
      >
        <div class="window">
          <header>
            <h2 id="title">YAML</h2>
            <button
              class="round"
              title=${L}
              aria-label=${L}
              @click=${this._close}
            >
              ${y(r1)}
            </button>
          </header>
          <p>${l(C,this.unsaved?"yaml_unsaved":"yaml_saved")}</p>
          <pre tabindex="0">${this.yaml}</pre>
          <footer>
            <button class="plain" @click=${this._copy}>
              ${y(H5)} ${l(C,this._answer)}
            </button>
          </footer>
        </div>
      </dialog>
    `}};a1.styles=[B,p1,O`
      dialog {
        width: min(720px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100dvh - 32px);
        padding: 0;
        overflow: hidden;
        border: none;
        border-radius: 16px;
        background: var(--card);
        color: inherit;
        box-shadow: 0 8px 32px rgb(0 0 0 / 35%);
      }
      dialog::backdrop {
        background: rgb(0 0 0 / 40%);
      }
      .window {
        display: flex;
        flex-direction: column;
        max-height: calc(100dvh - 32px);
        padding: 12px 20px 20px;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-right: -10px;
      }
      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
      }
      p {
        margin: 0 0 12px;
        color: var(--quiet);
      }
      pre {
        flex: 1;
        min-height: 0;
        margin: 0;
        padding: 12px;
        overflow: auto;
        border-radius: 8px;
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
        font-family: var(--ha-font-family-code, monospace);
        font-size: 13px;
        user-select: text;
        -webkit-user-select: text;
      }
      footer {
        display: flex;
        margin-top: 16px;
      }
    `],n([s({attribute:!1})],a1.prototype,"hass",2),n([s()],a1.prototype,"yaml",2),n([s({type:Boolean})],a1.prototype,"unsaved",2),n([g()],a1.prototype,"_answer",2),n([K("dialog")],a1.prototype,"_dialog",2),n([K("pre")],a1.prototype,"_pre",2),a1=n([f("flow-yaml")],a1);function I(V,H=!1){history[H?"replaceState":"pushState"](null,"",V),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:H}}))}function V9(V,H){V.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))}var L9={label:"edit",icon:l0,run:V=>V.edit()};var e9={label:"add_other",icon:e5,run:V=>V.together()};var r9=[[w5,e9,L9]];function x2(V,H=""){if(Array.isArray(V))return V.length?V.map(C=>{let L=x2(C,`${H}  `);return`${H}- ${L.trimStart()}`}).join(`
`):"[]";if(w(V)){let C=Object.entries(V);return C.length?C.map(([L,e])=>Array.isArray(e)&&e.length||w(e)&&Object.keys(e).length?`${H}${L}:
${x2(e,`${H}  `)}`:`${H}${L}: ${x2(e)}`.trimEnd()).join(`
`):"{}"}return V==null?"":typeof V=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(V)?JSON.stringify(V):V:String(V)}var O1=class extends S{constructor(){super(...arguments);this.nodeId=""}_text(C,L={}){return l(this.hass.language,C,L)}render(){let{nodeId:C,node:L,run:e}=this,r=s5(this.hass,L),M=e?.steps.filter(i=>i.node===C)??[],t=e?.visits[C]??0,o=Object.fromEntries(Object.entries(M.at(-1)?.details??{}).map(([i,a])=>[i||C,a]));return d`
      <section>
        ${r?d`<p class="hint">${r}</p>`:x}
        ${e?d`<p class="happened">${x5(this.hass,C,L,e)}</p>`:x}
        ${t>1?d`
                <p class="hint">
                  ${this._text("times",{count:t})}.
                  ${this._text("last_visits")}:
                </p>
                <ul>
                  ${M.slice(-5).reverse().map(i=>d`
                        <li>
                          ${e1(this.hass,i.started)} ·
                          ${i3(this.hass,L,i)}
                        </li>
                      `)}
                </ul>
              `:x}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${x2({[C]:L.config})}</pre>
          ${Object.keys(o).length?d`<h3>${this._text("measured")}</h3>
                  <pre>${x2(o)}</pre>`:x}
        </details>
      </section>
    `}};O1.styles=[B,p1,P1],n([s({attribute:!1})],O1.prototype,"hass",2),n([s({attribute:!1})],O1.prototype,"node",2),n([s({attribute:!1})],O1.prototype,"run",2),n([s({attribute:!1})],O1.prototype,"nodeId",2),O1=n([f("flow-details")],O1);var M9={shows:({node:V})=>V!==void 0,render:({hass:V,flow:H,runs:C,node:L})=>d`
    <flow-details
      .hass=${V}
      .nodeId=${L}
      .node=${H.nodes[L]}
      .run=${C.chosen}
    >
    </flow-details>
  `};var t9={shows:V=>!!V.error,render:V=>d`<section class="card error" role="alert">${V.error}</section>`};var A1=class extends S{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,L={}){return l(this.hass.language,C,L)}_tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>b(this.flow.nodes[C]).starts)}_startChosen(C){this._start=C.target.value}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,L=this.hass.states[C.entity_id]?.state,e=this._starts;return d`
      <section class=${this.picked?"next":""}>
        <div class="start">
          ${e.length>1?d`
                  <select
                    aria-label=${this._text("start_from")}
                    @change=${this._startChosen}
                  >
                    ${e.map(r=>d`
                        <option value=${r} ?selected=${r===this._start}>
                          ${Q(r,C.nodes[r])}
                        </option>
                      `)}
                  </select>
                `:x}
          <button
            class="main"
            ?disabled=${L==="unavailable"}
            @click=${this._go}
          >
            ${y(C2)} ${this._text("start")}
          </button>
        </div>
        ${this.picked?d`<h2>${this._text("runs")}</h2>`:x}
        ${this.runs.length?d`
                <div class="runs">
                  ${this.runs.map(r=>this._runRow(r))}
                </div>
                <p class="hint">
                  ${this._text(this.picked?"runs_help":"pick_node")}
                </p>
              `:d`<p class="hint">${this._text("no_runs")}</p>`}
      </section>
    `}_runRow(C){let L=()=>this._tell("run-chosen",C);return d`
      <button
        class="run"
        aria-pressed=${C===this.chosen?"true":"false"}
        @click=${L}
      >
        <span class="outcome-${C.outcome}"
          >${y(V2[C.outcome])}</span
        >
        <span class="when">${e1(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${o3(this.hass,C)?d`· ${o3(this.hass,C)}`:x}
        </span>
        ${C.error?d`<span class="error">${F(C.error,this.hass)}</span>`:x}
      </button>
    `}};A1.styles=[B,p1,P1],n([s({attribute:!1})],A1.prototype,"hass",2),n([s({attribute:!1})],A1.prototype,"flow",2),n([s({attribute:!1})],A1.prototype,"runs",2),n([s({attribute:!1})],A1.prototype,"chosen",2),n([s({type:Boolean})],A1.prototype,"picked",2),n([g()],A1.prototype,"_start",2),A1=n([f("flow-runs")],A1);var o9={render:V=>{let H=L=>V.runs.choose(L.detail),C=()=>V.runs.chooseLatest();return d`
      <flow-runs
        .hass=${V.hass}
        .flow=${V.flow}
        .runs=${V.runs.all}
        .chosen=${V.runs.chosen}
        .picked=${V.node!==void 0}
        @run-chosen=${H}
        @started=${C}
      ></flow-runs>
    `}};var i9=[t9,M9,o9];var K6=1e3,F5=class{constructor(H){this.all=[];this.choice="latest";this.flowId="";this.changed=H}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(H=>H.run_id===this.choice)}get running(){return this.all.some(H=>!H.finished)}choose(H){let C=H===this.all[0];this.choice=H===this.chosen?"none":C?"latest":H.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(H){this.flowId=H,this.all=[],this.chooseLatest()}start(H){this.hass=H,this.unsubscribe=H.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this._soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(H=>H()).catch(()=>{}),this.unsubscribe=void 0}async load(H=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let L=await H.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=L,this.changed()}catch(L){W(`no runs of "${C}"`,L);return}this.unsubscribe&&this.running&&this._soon(K6)}}_soon(H=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},H)}};var u1={new:"-/new",import:"-/import",together:"-/together"},v2=(V,H)=>[V,u1.together,...H.map(encodeURIComponent)].join("/");function D5(V){let H=`/${u1.together}`;if(V!==H&&!V.startsWith(`${H}/`))return;let C=V.slice(H.length).split("/").filter(Boolean);return[...new Set(C.map(decodeURIComponent))]}var C1=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._selected=[];this._changes=0;this._session=new $5(()=>this._changes++);this._runs=new F5(()=>this._changes++);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let L=C.get("hass"),e=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(r=>r.config.entity_id??[])];return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||L.locale!==this.hass.locale||e.some(r=>L.states[r]!==this.hass.states[r])}willUpdate(C){let L=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._selected=[],L.close(),this.flow.flow_id||L.create(this.flow,this._text("new_flow"),this.narrow?null:{})),L.close(!0),this._runs.load(this.hass));let{nodes:e}=L.draft??this.flow,r=this._selected.filter(M=>e[M]);this._selected=L.draft?r:r.slice(0,1)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():I(this.base)}get _places(){return this.narrow?this._session.draft.layout:this._canvas.places}async _yaml(){let C=this._session,L=C.dirty;try{let e=C.draft?this._places:null,r=await C.yaml(this.hass,this.flow,e);this._shown={yaml:r,unsaved:L}}catch(e){C.set({error:F(e,this.hass)})}}_hideYaml(){this._shown=void 0}async _save(){let C=await this._session.save(this.hass,this._places);C&&I(`${this.base}/${encodeURIComponent(C)}`,!0)}async _delete(){await this._session.remove(this.hass)&&I(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _select(C){this._selected=C,await this.updateComplete,await this._canvas.updateComplete;let L=this._selected.at(-1);L&&this._canvas.show(L)}async _addWith(C){await this._adder.open(C)||this._session.set({error:this._text("edit_no_settings")})}_added(C){W2(this._editContext(this._session.draft),C.detail)}_link(C,L){this._session.change(J4(this._session.draft,C,L))}_editContext(C){return{hass:this.hass,session:this._session,draft:C,flow:this.flow,running:this._runs.running,narrow:this.narrow,selected:this._selected,select:L=>{this._select(L)},addWith:L=>{this._addWith(L)},arrange:()=>{this._arrange()},yaml:()=>{this._yaml()},leave:()=>this._leave(),remove:()=>{this._delete()},notify:L=>V9(this,L),text:(L,e)=>this._text(L,e)}}get _viewContext(){return{hass:this.hass,flow:this.flow,runs:this._runs,node:this._selected[0],error:this._session.error,yaml:()=>{this._yaml()},edit:()=>this._edit(),together:()=>I(v2(this.base,[this.flow.flow_id]))}}_nodeSelected(C){this._selected=C.detail}_nodeChanged({detail:C}){let L=this._editContext(this._session.draft);P5(L,C.id,[C.config])}_nodesMoved({detail:C}){let{draft:L}=this._session;this._session.change(s3(L,C),`move ${Object.keys(C)}`)}_connected(C){this._link(C.detail,!0)}_disconnected(C){this._link(C.detail,!1)}_back(){I(this.base)}render(){let{draft:C}=this._session,L=C&&this._editContext(C);return d`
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
          ${L?d`
                  <div class="toolbar card">
                    <flow-actions
                      .language=${this.hass.language}
                      .groups=${b4}
                      .context=${L}
                      .disabled=${this._session.saving}
                    ></flow-actions>
                  </div>
                `:x}
        </div>
        <flow-side .language=${this.hass.language} .narrow=${this.narrow}>
          ${L?d`
                  <flow-cards
                    .cards=${X4}
                    .context=${L}
                  ></flow-cards>
                  <flow-adder
                    .hass=${this.hass}
                    .narrow=${this.narrow}
                    @configs=${this._added}
                  ></flow-adder>
                `:this._viewSide()}
        </flow-side>
      </main>
      ${this._shown?d`
              <flow-yaml
                .hass=${this.hass}
                .yaml=${this._shown.yaml}
                .unsaved=${this._shown.unsaved}
                @closed=${this._hideYaml}
              ></flow-yaml>
            `:x}
    `}_viewSide(){let C=this._selected[0],L=C===void 0?void 0:this.flow.nodes[C];return d`
      <flow-frame
        .chosen=${!!L}
        .narrow=${this.narrow}
        .heading=${L?Q(C,L):this._text("runs")}
        .subheading=${L?m2(this.hass,L):""}
        .close=${L?this._text("close"):""}
        @closed=${this._unselect}
      >
        <flow-cards
          .cards=${i9}
          .context=${this._viewContext}
        ></flow-cards>
      </flow-frame>
    `}_unselect(){this._selected=[]}_editHeader(C){let{saving:L}=this._session;return d`
      <button
        class="round"
        title=${this._text("cancel")}
        aria-label=${this._text("cancel")}
        ?disabled=${L}
        @click=${this._cancel}
      >
        ${y(r1)}
      </button>
      <h1>${this._text("edit_title",{name:C.alias})}</h1>
      <button
        class="main"
        ?disabled=${L||this._session.outdated(this.flow)}
        @click=${this._save}
      >
        ${this._text("save")}
      </button>
    `}_viewHeader(){let C=this.flow;return d`
      <button
        class="round"
        title=${this._text("back")}
        aria-label=${this._text("back")}
        @click=${this._back}
      >
        ${y(J1)}
      </button>
      <h1>${C.alias}</h1>
      <flow-actions
        .language=${this.hass.language}
        .groups=${r9}
        .context=${this._viewContext}
      ></flow-actions>
      ${s2(this.hass,C)}
    `}};C1.styles=[B,p1,O`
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
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) .drawing {
        flex: 3;
        min-height: 0;
      }
      header .main {
        flex: none;
        padding: 0 20px;
      }
    `],n([s({attribute:!1})],C1.prototype,"hass",2),n([s({attribute:!1})],C1.prototype,"flow",2),n([s()],C1.prototype,"base",2),n([s({type:Boolean,reflect:!0})],C1.prototype,"narrow",2),n([g()],C1.prototype,"_selected",2),n([g()],C1.prototype,"_changes",2),n([g()],C1.prototype,"_shown",2),n([K("flow-canvas")],C1.prototype,"_canvas",2),n([K("flow-adder")],C1.prototype,"_adder",2),C1=n([f("flow-view")],C1);var q6={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},a9=V=>V===`/${u1.new}`,A9={shows:({path:V,flow:H})=>a9(V)||!!H,render:({hass:V,base:H,narrow:C,path:L,flow:e})=>d`
    <flow-view
      .hass=${V}
      .flow=${a9(L)?q6:e}
      .base=${H}
      .narrow=${C}
    ></flow-view>
  `};var H1=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){return C.size===1&&C.has("hass")&&this.hasUpdated?C.get("hass").localize!==this.hass.localize:!0}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){W("no automations",C),this._error=F(C,this.hass)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let L=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let e={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:L.nodes,layout:null,last_run:null};this._preview={flow:e,yaml:L.yaml}}catch(L){W("cannot convert",L),this._chosen===C&&(this._error=F(L,this.hass))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});I(`${this.base}/${encodeURIComponent(C)}`)}catch(C){W("cannot add the flow",C),this._error=F(C,this.hass)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):I(this.base)}render(){return d`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${y(J1)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,L=this._search.trim().toLowerCase(),e=C?.filter(r=>r.name.toLowerCase().includes(L));return d`
      <main class="list">
        ${this._error?d`<p class="error" role="alert">
                ${this._text("convert_failed",{error:this._error})}
              </p>`:x}
        ${C?C.length?d`
                  <p>${this._text("convert_help")}</p>
                  <input
                    type="search"
                    .value=${this._search}
                    placeholder=${this._text("convert_search")}
                    aria-label=${this._text("convert_search")}
                    @input=${this._searched}
                  />
                  ${e.length?d`<div class="card">
                          ${e.map(r=>this._row(r))}
                        </div>`:d`<p>${this._text("convert_nothing")}</p>`}
                `:d`<p>${this._text("convert_none")}</p>`:d`<p>${this._error?x:this._text("loading")}</p>`}
      </main>
    `}_searched(C){this._search=C.target.value}_row(C){let L=()=>this._choose(C);return d`
      <button class="row" ?disabled=${!!C.problem} @click=${L}>
        <span>${C.name}</span>
        ${C.problem?d`<small
                >${this._text("convert_cannot",{error:F(C.problem,this.hass)})}</small
              >`:x}
      </button>
    `}_renderChosen(){let C=this._preview;return d`
      ${C?d`
              <flow-canvas
                .hass=${this.hass}
                .flow=${C.flow}
                .narrow=${this.narrow}
              ></flow-canvas>
            `:d`<div class="space">
              ${this._error?x:this._text("loading")}
            </div>`}
      <footer>
        ${this._error?d`<p class="error" role="alert">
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
        ${C?d`
                <details>
                  <summary>YAML</summary>
                  <pre>${C.yaml}</pre>
                </details>
              `:x}
      </footer>
    `}};H1.styles=[B,O`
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
    `],n([s({attribute:!1})],H1.prototype,"hass",2),n([s()],H1.prototype,"base",2),n([s({type:Boolean,reflect:!0})],H1.prototype,"narrow",2),n([g()],H1.prototype,"_automations",2),n([g()],H1.prototype,"_search",2),n([g()],H1.prototype,"_chosen",2),n([g()],H1.prototype,"_preview",2),n([g()],H1.prototype,"_error",2),n([g()],H1.prototype,"_busy",2),H1=n([f("flow-import")],H1);var n9={shows:({path:V})=>V===`/${u1.import}`,render:({hass:V,base:H,narrow:C})=>d`<flow-import
      .hass=${V}
      .base=${H}
      .narrow=${C}
    ></flow-import>`};var d9={label:"convert",icon:a0,run:({base:V})=>I(`${V}/${u1.import}`)};var p9={label:"new_flow",icon:k1,run:({base:V})=>I(`${V}/${u1.new}`)};var m9={label:"open_together",icon:e5,count:({ticked:V})=>V.length,run:({base:V,ticked:H})=>I(v2(V,H))};var l9={label:"reload",icon:v0,run:({hass:V})=>{V.callService("flow","reload")}};var s9=[[m9],[p9,d9,l9]];var L1=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1;this.ticked=[]}_text(C,L={}){return l(this.hass.language,C,L)}_menu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){return d`
      <header>
        <button class="round menu" aria-label="Menu" @click=${this._menu}>
          ${y(p0)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions
          .language=${this.hass.language}
          .groups=${s9}
          .context=${this}
        >
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return d`<p class="message">
        ${this._text("load_failed",{error:this.error})}
      </p>`;if(!this.data||this.searching)return d`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:L}=this.data;return d`
      ${this.gone?d`<p class="message">${this._text("gone")}</p>`:x}
      ${L.map(e=>d`
          <div class="card problem" role="alert">
            <span class="outcome-error">${y(C5)}</span>
            <div>
              <strong>${this._text("problem",{name:e.name})}</strong>
              <div>${F(e.error,this.hass)}</div>
            </div>
          </div>
        `)}
      ${C.length?d`<div class="card list">
              ${C.map(e=>this._row(e))}
            </div>`:d`
              <div class="empty">
                ${y(X5)}
                <h2>${this._text("no_flows")}</h2>
                <p>${this._text("no_flows_help")}</p>
              </div>
            `}
    `}_row(C){let L=`${this.base}/${encodeURIComponent(C.flow_id)}`,e=this.hass.states[C.entity_id]?.state,r=C.last_run,M=i=>{i.ctrlKey||i.metaKey||i.shiftKey||(i.preventDefault(),I(L))},t=i=>{let a=this.ticked.filter(m=>m!==C.flow_id),{checked:A}=i.target;this.ticked=A?[...a,C.flow_id]:a},o=this._text("tick",{name:C.alias});return d`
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
            ${y(r?V2[r.outcome]:X5)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${e==="unavailable"?`${this._text("unavailable")} \xB7 `:x}
              ${r?`${this._text(`run_${r.outcome}`)} \xB7 ${e1(this.hass,r.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${y(X3)}
        </a>
        ${s2(this.hass,C)}
      </div>
    `}};L1.styles=[B,O`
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
    `],n([s({attribute:!1})],L1.prototype,"hass",2),n([s({attribute:!1})],L1.prototype,"data",2),n([s()],L1.prototype,"error",2),n([s()],L1.prototype,"base",2),n([s({type:Boolean,reflect:!0})],L1.prototype,"narrow",2),n([s({type:Boolean})],L1.prototype,"searching",2),n([s({type:Boolean})],L1.prototype,"gone",2),n([g()],L1.prototype,"ticked",2),L1=n([f("flow-list")],L1);var x9={shows:()=>!0,render:({hass:V,data:H,error:C,base:L,narrow:e,searching:r,gone:M})=>d`
    <flow-list
      .hass=${V}
      .data=${H}
      .error=${C}
      .base=${L}
      .narrow=${e}
      .searching=${r}
      .gone=${M}
    ></flow-list>
  `};var Y6=60,u3=24,X6=40,J6=360,v9=(V,H)=>`${V}/${H}`;function u9(V){let H=V.lastIndexOf("/");return{flow:V.slice(0,H),node:V.slice(H+1)}}function c3(V){let H={};for(let C of V)for(let[L,e]of Object.entries(C.nodes)){let r={...e.config,alias:Q(L,e)};H[v9(C.flow_id,L)]={...e,config:r}}return{flow_id:V.map(C=>C.flow_id).join(" "),entity_id:"",alias:"",description:null,mode:"",nodes:H,layout:null,last_run:null}}function c9(V,H,C){let L={width:0,height:0,nodes:new Map,links:[],exits:[],inputs:[],origin:{x:0,y:0}},e=[];for(let{flow_id:r,nodes:M,layout:t}of V){let o=e.length?L.height+X6:0,i={x:u3,y:o+Y6},a=E2(M,H,C,t,i),A=m=>v9(r,m);for(let[m,p]of a.nodes)L.nodes.set(A(m),p);for(let m of a.links)L.links.push({...m,from:A(m.from),to:A(m.to)});for(let m of a.exits)L.exits.push({...m,from:A(m.from)});for(let{to:m,at:p}of a.inputs)L.inputs.push({to:A(m),at:p});L.width=Math.max(L.width,a.width+u3,J6),L.height=a.height+u3,e.push({id:r,x:0,y:o,width:0,height:L.height-o})}return L.frames=e.map(r=>({...r,width:L.width})),L}function Z9(V,H,C,L){let e=H.alias,r=(M,t,o)=>d`
    <button class="round" title=${t} aria-label=${t} @click=${o}>
      ${y(M)}
    </button>
  `;return d`
    <header>
      <h2 title=${e}>${e}</h2>
      ${s2(V,H)}
      ${r(j3,l(V.language,"together_open",{name:e}),C)}
      ${r(r1,l(V.language,"together_remove",{name:e}),L)}
    </header>
  `}var M1=class extends S{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.flows=[];this.path="";this._search="";this._shown=[];this._merged=c3([]);this._draw=(C,L)=>c9(this._shown,z,L);this._head=({id:C})=>{let L=this._shown.find(M=>M.flow_id===C);if(!L)return x;let e=()=>I(`${this.base}/${encodeURIComponent(C)}`),r=()=>this._show(this._ids.filter(M=>M!==C));return Z9(this.hass,L,e,r)}}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){let L=C.get("hass");return C.size>1||!L||L.localize!==this.hass.localize||L.language!==this.hass.language||this._shown.some(({entity_id:e})=>L.states[e]!==this.hass.states[e])}willUpdate(C){if(!C.has("flows")&&!C.has("path"))return;let L=this._shown;this._shown=(D5(this.path)??[]).flatMap(r=>this.flows.find(M=>M.flow_id===r)??[]),L.length===this._shown.length&&this._shown.every(({flow_id:r,nodes:M,layout:t},o)=>r===L[o].flow_id&&M===L[o].nodes&&JSON.stringify(t)===JSON.stringify(L[o].layout))||(this._merged=c3(this._shown)),this._node&&!this._merged.nodes[this._node]&&(this._node=void 0)}_show(C){I(v2(this.base,C))}get _ids(){return this._shown.map(C=>C.flow_id)}_back(){I(this.base)}_nodeSelected(C){this._node=C.detail[0]}_searched(C){this._search=C.target.value}render(){return d`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${y(J1)}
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
        <flow-side .language=${this.hass.language} .narrow=${this.narrow}>
          ${this._node?this._details(this._node):this._picker()}
        </flow-side>
      </main>
    `}_unselect(){this._node=void 0}_details(C){let{flow:L,node:e}=u9(C),r=this._shown.find(M=>M.flow_id===L).nodes[e];return d`
      <flow-frame
        chosen
        .narrow=${this.narrow}
        .heading=${Q(e,r)}
        .subheading=${m2(this.hass,r)}
        .close=${this._text("close")}
        @closed=${this._unselect}
      >
        <flow-details
          .hass=${this.hass}
          .nodeId=${e}
          .node=${r}
        ></flow-details>
      </flow-frame>
    `}_picker(){let C=this._search.trim().toLowerCase(),L=this.flows.filter(r=>!this._shown.includes(r)),e=L.filter(({alias:r})=>r.toLowerCase().includes(C));return d`
      <flow-frame .narrow=${this.narrow} .heading=${this._text("together_add")}>
        ${L.length?d`
                <input
                  type="search"
                  .value=${this._search}
                  placeholder=${this._text("together_search")}
                  aria-label=${this._text("together_search")}
                  @input=${this._searched}
                />
              `:d`<p class="hint">${this._text("together_all")}</p>`}
        ${e.map(r=>this._option(r))}
        ${L.length&&!e.length?d`<p class="hint">${this._text("together_nothing")}</p>`:x}
      </flow-frame>
    `}_option({flow_id:C,alias:L}){return d`
      <button class="option" @click=${()=>this._show([...this._ids,C])}>
        ${y(k1)} <span>${L}</span>
      </button>
    `}};M1.styles=[B,P1,O`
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
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) flow-canvas {
        flex: 3;
        min-height: 0;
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
    `],n([s({attribute:!1})],M1.prototype,"hass",2),n([s()],M1.prototype,"base",2),n([s({type:Boolean,reflect:!0})],M1.prototype,"narrow",2),n([s({attribute:!1})],M1.prototype,"flows",2),n([s()],M1.prototype,"path",2),n([g()],M1.prototype,"_search",2),n([g()],M1.prototype,"_node",2),M1=n([f("flow-together")],M1);var S9={shows:({path:V,data:H})=>!!(H&&D5(V)),render:({hass:V,base:H,narrow:C,path:L,data:e})=>d`
    <flow-together
      .hass=${V}
      .base=${H}
      .narrow=${C}
      .flows=${e.flows}
      .path=${L}
    ></flow-together>
  `};var h9=[n9,S9,A9,x9];var n1=class extends S{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(L=>L()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){q0(()=>!!this.hass.debugConnection),this._connect()}_connect(){let{connection:C}=this.hass,L=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(L,"flows_reloaded"),C.subscribeMessage(L,{type:"flow/subscribe"}),...X0(this.hass)],this.hass.loadBackendTranslation?.("exceptions");for(let e of["services","triggers","conditions","device_automation","selector"])this.hass.loadBackendTranslation?.(e);this._load()}_changed(C,L){return C.states[L.entity_id]!==this.hass.states[L.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let L=C.get("hass");return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||!this._data||this._data.flows.some(e=>this._changed(L,e))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),L=new Map(this._data?.flows.map(e=>[e.flow_id,e]));for(let e of C.flows){let r=L.get(e.flow_id);r&&JSON.stringify(r.nodes)===JSON.stringify(e.nodes)&&(e.nodes=r.nodes)}this._data=C,this._error=void 0}catch(C){W("the flows cannot be loaded",C),this._error=F(C,this.hass)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(L=>L.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(W(`there is no flow "${C}"`),this._gone=C)})}render(){let C=this._open,L={hass:this.hass,narrow:this.narrow,base:this._base,path:this.route?.path??"",flow:this._find(C),data:this._data,error:this._error,searching:!!C&&C!==this._gone,gone:!!C&&C===this._gone};return h9.find(e=>e.shows(L)).render(L)}};n1.styles=O`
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
  `,n([s({attribute:!1})],n1.prototype,"hass",2),n([s({type:Boolean,reflect:!0})],n1.prototype,"narrow",2),n([s({attribute:!1})],n1.prototype,"route",2),n([g()],n1.prototype,"_data",2),n([g()],n1.prototype,"_error",2),n([g()],n1.prototype,"_gone",2),n1=n([f("flow-panel")],n1);export{n1 as FlowPanel};
