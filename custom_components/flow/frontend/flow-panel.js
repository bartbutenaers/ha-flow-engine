// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var P4=Object.defineProperty;var _4=Object.getOwnPropertyDescriptor;var m=(V,H,C,L)=>{for(var e=L>1?void 0:L?_4(H,C):H,r=V.length-1,M;r>=0;r--)(M=V[r])&&(e=(L?M(H,C,e):M(e))||e);return L&&e&&P4(H,C,e),e};var y2=globalThis,w2=y2.ShadowRoot&&(y2.ShadyCSS===void 0||y2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,p5=Symbol(),G5=new WeakMap,o2=class{constructor(H,C,L){if(this._$cssResult$=!0,L!==p5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(w2&&H===void 0){let L=C!==void 0&&C.length===1;L&&(H=G5.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&G5.set(C,H))}return H}toString(){return this.cssText}},Q5=V=>new o2(typeof V=="string"?V:V+"",void 0,p5),y=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((L,e,r)=>L+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+V[r+1],V[0]);return new o2(C,V,p5)},K5=(V,H)=>{if(w2)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let L=document.createElement("style"),e=y2.litNonce;e!==void 0&&L.setAttribute("nonce",e),L.textContent=C.cssText,V.appendChild(L)}},m5=w2?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let L of H.cssRules)C+=L.cssText;return Q5(C)})(V):V;var{is:B4,defineProperty:T4,getOwnPropertyDescriptor:R4,getOwnPropertyNames:F4,getOwnPropertySymbols:E4,getPrototypeOf:$4}=Object,b2=globalThis,j5=b2.trustedTypes,D4=j5?j5.emptyScript:"",N4=b2.reactiveElementPolyfillSupport,i2=(V,H)=>V,a2={toAttribute(V,H){switch(H){case Boolean:V=V?D4:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},k2=(V,H)=>!B4(V,H),q5={attribute:!0,type:String,converter:a2,reflect:!1,useDefault:!1,hasChanged:k2};Symbol.metadata??=Symbol("metadata"),b2.litPropertyMetadata??=new WeakMap;var n1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=q5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let L=Symbol(),e=this.getPropertyDescriptor(H,L,C);e!==void 0&&T4(this.prototype,H,e)}}static getPropertyDescriptor(H,C,L){let{get:e,set:r}=R4(this.prototype,H)??{get(){return this[C]},set(M){this[C]=M}};return{get:e,set(M){let t=e?.call(this);r?.call(this,M),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??q5}static _$Ei(){if(this.hasOwnProperty(i2("elementProperties")))return;let H=$4(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(i2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(i2("properties"))){let C=this.properties,L=[...F4(C),...E4(C)];for(let e of L)this.createProperty(e,C[e])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[L,e]of C)this.elementProperties.set(L,e)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let e=this._$Eu(C,L);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let e of L)C.unshift(m5(e))}else H!==void 0&&C.push(m5(H));return C}static _$Eu(H,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return K5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,L){this._$AK(H,L)}_$ET(H,C){let L=this.constructor.elementProperties.get(H),e=this.constructor._$Eu(H,L);if(e!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:a2).toAttribute(C,L.type);this._$Em=H,r==null?this.removeAttribute(e):this.setAttribute(e,r),this._$Em=null}}_$AK(H,C){let L=this.constructor,e=L._$Eh.get(H);if(e!==void 0&&this._$Em!==e){let r=L.getPropertyOptions(e),M=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:a2;this._$Em=e;let t=M.fromAttribute(C,r.type);this[e]=t??this._$Ej?.get(e)??t,this._$Em=null}}requestUpdate(H,C,L,e=!1,r){if(H!==void 0){let M=this.constructor;if(e===!1&&(r=this[H]),L??=M.getPropertyOptions(H),!((L.hasChanged??k2)(r,C)||L.useDefault&&L.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(M._$Eu(H,L))))return;this.C(H,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:L,reflect:e,wrapped:r},M){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,M??C??this[H]),r!==!0||M!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(C=void 0),this._$AL.set(H,C)),e===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,r]of this._$Ep)this[e]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[e,r]of L){let{wrapped:M}=r,t=this[e];M!==!0||this._$AL.has(e)||t===void 0||this.C(e,void 0,r,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};n1.elementStyles=[],n1.shadowRootOptions={mode:"open"},n1[i2("elementProperties")]=new Map,n1[i2("finalized")]=new Map,N4?.({ReactiveElement:n1}),(b2.reactiveElementVersions??=[]).push("2.1.2");var s5=globalThis,Y5=V=>V,P2=s5.trustedTypes,X5=P2?P2.createPolicy("lit-html",{createHTML:V=>V}):void 0,x5="$lit$",d1=`lit$${Math.random().toFixed(9).slice(2)}$`,v5="?"+d1,W4=`<${v5}>`,k1=document,n2=()=>k1.createComment(""),d2=V=>V===null||typeof V!="object"&&typeof V!="function",Z5=Array.isArray,e3=V=>Z5(V)||typeof V?.[Symbol.iterator]=="function",l5=`[ 	
\f\r]`,A2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,J5=/-->/g,C3=/>/g,w1=RegExp(`>|${l5}(?:([^\\s"'>=/]+)(${l5}*=${l5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),H3=/'/g,V3=/"/g,r3=/^(?:script|style|textarea|title)$/i,u5=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),d=u5(1),H1=u5(2),q9=u5(3),C1=Symbol.for("lit-noChange"),s=Symbol.for("lit-nothing"),L3=new WeakMap,b1=k1.createTreeWalker(k1,129);function M3(V,H){if(!Z5(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return X5!==void 0?X5.createHTML(H):H}var t3=(V,H)=>{let C=V.length-1,L=[],e,r=H===2?"<svg>":H===3?"<math>":"",M=A2;for(let t=0;t<C;t++){let o=V[t],a,n,i=-1,A=0;for(;A<o.length&&(M.lastIndex=A,n=M.exec(o),n!==null);)A=M.lastIndex,M===A2?n[1]==="!--"?M=J5:n[1]!==void 0?M=C3:n[2]!==void 0?(r3.test(n[2])&&(e=RegExp("</"+n[2],"g")),M=w1):n[3]!==void 0&&(M=w1):M===w1?n[0]===">"?(M=e??A2,i=-1):n[1]===void 0?i=-2:(i=M.lastIndex-n[2].length,a=n[1],M=n[3]===void 0?w1:n[3]==='"'?V3:H3):M===V3||M===H3?M=w1:M===J5||M===C3?M=A2:(M=w1,e=void 0);let p=M===w1&&V[t+1].startsWith("/>")?" ":"";r+=M===A2?o+W4:i>=0?(L.push(a),o.slice(0,i)+x5+o.slice(i)+d1+p):o+d1+(i===-2?t:p)}return[M3(V,r+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},p2=class V{constructor({strings:H,_$litType$:C},L){let e;this.parts=[];let r=0,M=0,t=H.length-1,o=this.parts,[a,n]=t3(H,C);if(this.el=V.createElement(a,L),b1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(e=b1.nextNode())!==null&&o.length<t;){if(e.nodeType===1){if(e.hasAttributes())for(let i of e.getAttributeNames())if(i.endsWith(x5)){let A=n[M++],p=e.getAttribute(i).split(d1),x=/([.?@])?(.*)/.exec(A);o.push({type:1,index:r,name:x[2],strings:p,ctor:x[1]==="."?B2:x[1]==="?"?T2:x[1]==="@"?R2:_1}),e.removeAttribute(i)}else i.startsWith(d1)&&(o.push({type:6,index:r}),e.removeAttribute(i));if(r3.test(e.tagName)){let i=e.textContent.split(d1),A=i.length-1;if(A>0){e.textContent=P2?P2.emptyScript:"";for(let p=0;p<A;p++)e.append(i[p],n2()),b1.nextNode(),o.push({type:2,index:++r});e.append(i[A],n2())}}}else if(e.nodeType===8)if(e.data===v5)o.push({type:2,index:r});else{let i=-1;for(;(i=e.data.indexOf(d1,i+1))!==-1;)o.push({type:7,index:r}),i+=d1.length-1}r++}}static createElement(H,C){let L=k1.createElement("template");return L.innerHTML=H,L}};function P1(V,H,C=V,L){if(H===C1)return H;let e=L!==void 0?C._$Co?.[L]:C._$Cl,r=d2(H)?void 0:H._$litDirective$;return e?.constructor!==r&&(e?._$AO?.(!1),r===void 0?e=void 0:(e=new r(V),e._$AT(V,C,L)),L!==void 0?(C._$Co??=[])[L]=e:C._$Cl=e),e!==void 0&&(H=P1(V,e._$AS(V,H.values),e,L)),H}var _2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:L}=this._$AD,e=(H?.creationScope??k1).importNode(C,!0);b1.currentNode=e;let r=b1.nextNode(),M=0,t=0,o=L[0];for(;o!==void 0;){if(M===o.index){let a;o.type===2?a=new N1(r,r.nextSibling,this,H):o.type===1?a=new o.ctor(r,o.name,o.strings,this,H):o.type===6&&(a=new F2(r,this,H)),this._$AV.push(a),o=L[++t]}M!==o?.index&&(r=b1.nextNode(),M++)}return b1.currentNode=k1,e}p(H){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,C),C+=L.strings.length-2):L._$AI(H[C])),C++}},N1=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,L,e){this.type=2,this._$AH=s,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=L,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=P1(this,H,C),d2(H)?H===s||H==null||H===""?(this._$AH!==s&&this._$AR(),this._$AH=s):H!==this._$AH&&H!==C1&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):e3(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==s&&d2(this._$AH)?this._$AA.nextSibling.data=H:this.T(k1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:L}=H,e=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=p2.createElement(M3(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===e)this._$AH.p(C);else{let r=new _2(e,this),M=r.u(this.options);r.p(C),this.T(M),this._$AH=r}}_$AC(H){let C=L3.get(H.strings);return C===void 0&&L3.set(H.strings,C=new p2(H)),C}k(H){Z5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,e=0;for(let r of H)e===C.length?C.push(L=new V(this.O(n2()),this.O(n2()),this,this.options)):L=C[e],L._$AI(r),e++;e<C.length&&(this._$AR(L&&L._$AB.nextSibling,e),C.length=e)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let L=Y5(H).nextSibling;Y5(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},_1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,L,e,r){this.type=1,this._$AH=s,this._$AN=void 0,this.element=H,this.name=C,this._$AM=e,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=s}_$AI(H,C=this,L,e){let r=this.strings,M=!1;if(r===void 0)H=P1(this,H,C,0),M=!d2(H)||H!==this._$AH&&H!==C1,M&&(this._$AH=H);else{let t=H,o,a;for(H=r[0],o=0;o<r.length-1;o++)a=P1(this,t[L+o],C,o),a===C1&&(a=this._$AH[o]),M||=!d2(a)||a!==this._$AH[o],a===s?H=s:H!==s&&(H+=(a??"")+r[o+1]),this._$AH[o]=a}M&&!e&&this.j(H)}j(H){H===s?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},B2=class extends _1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===s?void 0:H}},T2=class extends _1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==s)}},R2=class extends _1{constructor(H,C,L,e,r){super(H,C,L,e,r),this.type=5}_$AI(H,C=this){if((H=P1(this,H,C,0)??s)===C1)return;let L=this._$AH,e=H===s&&L!==s||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,r=H!==s&&(L===s||e);e&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},F2=class{constructor(H,C,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){P1(this,H)}},o3={M:x5,P:d1,A:v5,C:1,L:t3,R:_2,D:e3,V:P1,I:N1,H:_1,N:T2,U:R2,B:B2,F:F2},I4=s5.litHtmlPolyfillSupport;I4?.(p2,N1),(s5.litHtmlVersions??=[]).push("3.3.3");var i3=(V,H,C)=>{let L=C?.renderBefore??H,e=L._$litPart$;if(e===void 0){let r=C?.renderBefore??null;L._$litPart$=e=new N1(H.insertBefore(n2(),r),r,void 0,C??{})}return e._$AI(V),e};var c5=globalThis,h=class extends n1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=i3(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C1}};h._$litElement$=!0,h.finalized=!0,c5.litElementHydrateSupport?.({LitElement:h});var z4=c5.litElementPolyfillSupport;z4?.({LitElement:h});(c5.litElementVersions??=[]).push("4.2.2");var O=V=>(H,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(V,H)}):customElements.define(V,H)};var U4={attribute:!0,type:String,converter:a2,reflect:!1,hasChanged:k2},G4=(V=U4,H,C)=>{let{kind:L,metadata:e}=C,r=globalThis.litPropertyMetadata.get(e);if(r===void 0&&globalThis.litPropertyMetadata.set(e,r=new Map),L==="setter"&&((V=Object.create(V)).wrapped=!0),r.set(C.name,V),L==="accessor"){let{name:M}=C;return{set(t){let o=H.get.call(this);H.set.call(this,t),this.requestUpdate(M,o,V,!0,t)},init(t){return t!==void 0&&this.C(M,void 0,V,t),t}}}if(L==="setter"){let{name:M}=C;return function(t){let o=this[M];H.call(this,t),this.requestUpdate(M,o,V,!0,t)}}throw Error("Unsupported decorator location: "+L)};function l(V){return(H,C)=>typeof C=="object"?G4(V,H,C):((L,e,r)=>{let M=e.hasOwnProperty(r);return e.constructor.createProperty(r,L),M?Object.getOwnPropertyDescriptor(e,r):void 0})(V,H,C)}function f(V){return l({...V,state:!0,attribute:!1})}var B1=(V,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(V,H,C),C);function V1(V,H){return(C,L,e)=>{let r=M=>M.renderRoot?.querySelector(V)??null;if(H){let{get:M,set:t}=typeof L=="object"?C:e??(()=>{let o=Symbol();return{get(){return this[o]},set(a){this[o]=a}}})();return B1(C,L,{get(){let o=M.call(this);return o===void 0&&(o=r(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return B1(C,L,{get(){return r(this)}})}}var S5={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",close:"Close",open_together:"Open together",tick:"Choose {name} to open together",add_other:"Show together with other flows",together:"Flows together",together_open:"Open {name} on its own",together_remove:"Take {name} off the drawing",together_add:"Add a flow",together_search:"Search by name",together_all:"All flows are on the drawing.",together_nothing:"No flow has this name.",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",cancel:"Cancel",edit_title:"Editing {name}",edit_help:"Drag a node to move it. Drag from a dot to another node to connect them. Choose a line to remove it. Select more nodes with Shift, or drag a box with it.",edit_help_phone:"Tap a dot and then the node it leads to. Tap a line to remove it. Moving nodes works on a wide screen.",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose \u201CAdd trigger\u201D at \u201CAdd a node\u201D.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",connections:"Leads to",connections_none:"This node leads nowhere yet.",disconnect:"Remove the connection to {name}",port_next:"next",redo:"Redo",run_nodes:"Run the action now",run_nodes_done:"Done: {name}",run_nodes_failed:"{name} failed: {error}",select_all:"Select all",selected:"{count} nodes selected",selected_help:"Drag one to move them all. The buttons above the drawing work on all of them.",duplicate:"Duplicate",copy:"Copy",cut:"Cut",paste:"Paste",disconnect_nodes:"Remove all connections",enable:"Enable",disable:"Disable",toggle:"Switch enabled and disabled",align_left:"Align left",align_right:"Align right",align_top:"Align top",align_bottom:"Align bottom",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Snap to grid",grid:"Grid",minimap:"Minimap",minimap_help:"Click or drag to look somewhere else"};var a3={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",close:"Sluiten",open_together:"Samen openen",tick:"Kies {name} om samen te openen",add_other:"Samen met andere flows tonen",together:"Flows samen",together_open:"{name} apart openen",together_remove:"{name} van de tekening halen",together_add:"Flow toevoegen",together_search:"Zoek op naam",together_all:"Alle flows staan op de tekening.",together_nothing:"Geen flow met deze naam.",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",cancel:"Annuleren",edit_title:"{name} bewerken",edit_help:"Sleep een node om hem te verplaatsen. Sleep van een bolletje naar een andere node om ze te verbinden. Kies een lijn om ze te verwijderen. Selecteer meer nodes met Shift, of trek er een kader mee.",edit_help_phone:"Tik op een bolletje en dan op de node die erna komt. Tik op een lijn om ze te verwijderen. Nodes verplaatsen kan op een breed scherm.",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies \u201CTrigger toevoegen\u201D bij \u201CNode toevoegen\u201D.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",connections:"Gaat naar",connections_none:"Deze node gaat nog nergens naartoe.",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder",redo:"Opnieuw",run_nodes:"Actie nu uitvoeren",run_nodes_done:"Uitgevoerd: {name}",run_nodes_failed:"{name} is mislukt: {error}",select_all:"Alles selecteren",selected:"{count} nodes geselecteerd",selected_help:"Versleep er een om ze allemaal te verplaatsen. De knoppen boven de tekening werken op allemaal.",duplicate:"Dupliceren",copy:"Kopi\xEBren",cut:"Knippen",paste:"Plakken",disconnect_nodes:"Alle verbindingen verwijderen",enable:"Inschakelen",disable:"Uitschakelen",toggle:"In- en uitgeschakeld omwisselen",align_left:"Links uitlijnen",align_right:"Rechts uitlijnen",align_top:"Boven uitlijnen",align_bottom:"Onder uitlijnen",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Vastklikken op raster",grid:"Raster",minimap:"Minimap",minimap_help:"Klik of sleep om ergens anders te kijken"};var Q4={en:S5,nl:a3};function v(V,H,C={}){return(Q4[(V??"en").split("-")[0]]??S5)[H].replace(/\{(\w+)\}/g,(e,r)=>String(C[r]??""))}var M1=V=>V==null?[]:Array.isArray(V)?V:[V],$=V=>typeof V=="object"&&V!==null&&!Array.isArray(V);function B(V,H){let C=V??{},{translation_domain:L,translation_key:e}=C;return(L&&e?H.localize?.(`component.${L}.exceptions.${e}.message`,C.translation_placeholders??{}):void 0)||String(C.message??V)}function E2(V,H){let C=V.states[String(H)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(H)}function T1(V,H,C){let L=H?V.states[H]:void 0,e=String(C);if(!L)return e;if(typeof C=="string"&&V.formatEntityState)return V.formatEntityState(L,C);let r=L.attributes.unit_of_measurement;return r?`${e} ${String(r)}`:e}function K(V,H,C=!1){let L=new Date(H),e=V.locale?.time_zone==="server"?V.config.time_zone:void 0,r=V.locale?.time_format,M={timeZone:e,hour:"2-digit",minute:"2-digit",second:"2-digit"};(r==="12"||r==="24")&&(M.hourCycle=r==="12"?"h12":"h23");let t=o=>o.toLocaleDateString("en-CA",{timeZone:e});return C&&t(L)!==t(new Date)&&(M.day="numeric",M.month="short"),new Intl.DateTimeFormat(V.language,M).format(L)}function m2(V,H){let C=(o,a)=>new Intl.NumberFormat(V.language,{style:"unit",unit:a,unitDisplay:"short",maximumFractionDigits:o<10&&a==="second"?1:0}).format(o);if(H<60)return C(H,"second");let[L,e,r]=H<3600?["minute","second",60]:["hour","minute",3600],M=Math.floor(H%r/(r/60)),t=C(Math.floor(H/r),L);return M?`${t} ${C(M,e)}`:t}var $2=V=>V.finished?(Date.parse(V.finished)-Date.parse(V.started))/1e3:0;function A3(V){if(typeof V=="number")return V;if(typeof V=="string"){let L=V.split(":").map(Number);if(L.some(Number.isNaN)||L.length>3)return;if(L.length===1)return L[0];let[e=0,r=0,M=0]=L;return e*3600+r*60+M}if(!$(V))return;let H={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[L,e]of Object.entries(V)){let r=Number(e)*(H[L]??NaN);if(Number.isNaN(r))return;C+=r}return C}function l2(V,H,C){let L=[];return H!==void 0&&L.push(v(V.language,"above",{limit:String(H)})),C!==void 0&&L.push(v(V.language,"below",{limit:String(C)})),L.join(` ${v(V.language,"and")} `)}var D2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var n3="M4 22H2V2H4V22M22 7H6V10H22V7M16 14H6V17H16V14Z",d3="M20 2H22V22H20V2M2 10H18V7H2V10M8 17H18V14H8V17Z",p3="M22 22H2V20H22V22M10 2H7V18H10V2M17 8H14V18H17V8Z";var m3="M22 2V4H2V2H22M7 22H10V6H7V22M14 16H17V6H14V16Z";var l3="M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z";var W1="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var s3="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var x3="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z";var h5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",v3="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var Z3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var u3="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var j="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var c3="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var S3="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",h3="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",f3="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",g3="M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z";var I1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var O3="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var y3="M7,2V13H10V22L17,10H13L17,2H7Z";var w3="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var b3="M10,4V8H14V4H10M16,4V8H20V4H16M16,10V14H20V10H16M16,16V20H20V16H16M14,20V16H10V20H14M8,20V16H4V20H8M8,14V10H4V14H8M8,8V4H4V8H8M10,14H14V10H10V14M4,2H20A2,2 0 0,1 22,4V20A2,2 0 0,1 20,22H4C2.92,22 2,21.1 2,20V4A2,2 0 0,1 4,2Z";var k3="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var P3="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var _3="M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.43 19.12,14.63 17.79,15L19.25,16.44C20.88,15.61 22,13.95 22,12A5,5 0 0,0 17,7M16,11H13.81L15.81,13H16V11M2,4.27L5.11,7.38C3.29,8.12 2,9.91 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12C3.9,10.41 5.11,9.1 6.66,8.93L8.73,11H8V13H10.73L13,15.27V17H14.73L18.74,21L20,19.74L3.27,3L2,4.27Z";var B3="M3,7V13A9,9 0 0,0 12,22A9,9 0 0,0 21,13V7H17V13A5,5 0 0,1 12,18A5,5 0 0,1 7,13V7M17,5H21V2H17M3,5H7V2H3";var T3="M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z";var R3="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var F3="M19,13H5V11H19V13Z";var N2="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var E3="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var z1="M8,5.14V19.14L19,12.14L8,5.14Z";var U1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var $3="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var D3="M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z";var N3="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var W3="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var I3="M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z";var W2="M5 3A2 2 0 0 0 3 5H5M7 3V5H9V3M11 3V5H13V3M15 3V5H17V3M19 3V5H21A2 2 0 0 0 19 3M3 7V9H5V7M7 7V11H11V7M13 7V11H17V7M19 7V9H21V7M3 11V13H5V11M19 11V13H21V11M7 13V17H11V13M13 13V17H17V13M3 15V17H5V15M19 15V17H21V15M3 19A2 2 0 0 0 5 21V19M7 19V21H9V19M11 19V21H13V19M15 19V21H17V19M19 19V21A2 2 0 0 0 21 19Z";var f5="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var z3="M18,18H6V6H18V18Z",U3="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var G3="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var Q3="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z";var K3="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var j3="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var I2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},G1=V=>(...H)=>({_$litDirective$:V,values:H}),x1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,L){this._$Ct=H,this._$AM=C,this._$Ci=L}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var t1=G1(class extends x1{constructor(V){if(super(V),V.type!==I2.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in H)H[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(H)}let C=V.element.classList;for(let L of this.st)L in H||(C.remove(L),this.st.delete(L));for(let L in H){let e=!!H[L];e===this.st.has(L)||this.nt?.has(L)||(e?(C.add(L),this.st.add(L)):(C.remove(L),this.st.delete(L)))}return C1}});var q3=V=>V??s;var S=(V,H)=>d`
  <svg
    class="icon"
    viewBox="0 0 24 24"
    role=${H?"img":"presentation"}
    aria-label=${H??""}
  >
    ${H1`<path d=${V}></path>`}
  </svg>
`,Q1={not_started:N2,queued:u3,running:$3,done:h5,yes:h5,no:c3,skipped:N2,stopped:U3,cancelled:N2,error:D2};var k=y`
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
`,v1=y`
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
`,Z1=y`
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
  /* A long form, that must not hide how to add a node. */
  :host([narrow]) .properties {
    order: 1;
  }
  .kinds {
    display: flex;
    flex-wrap: wrap;
    gap: 0 8px;
    margin: 8px 0;
  }
  .plain.remove {
    color: var(--bad);
  }
  section.error {
    color: var(--bad);
    overflow-wrap: anywhere;
  }
  .connection {
    display: grid;
    grid-template-columns: 64px 1fr auto;
    align-items: center;
    margin-right: -10px;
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
`;var g5=(V,H)=>typeof V=="function"?V(H):V;var K4="input, textarea, select, [contenteditable], [role=dialog], flow-settings, flow-fields, flow-properties";function J3(V,H){return[(H?V.metaKey:V.ctrlKey)&&"ctrl",V.shiftKey&&"shift",V.altKey&&"alt",V.key.toLowerCase()].filter(Boolean).join("+")}function C0(V,H,C){return V.flat().find(L=>L.shortcuts?.includes(C)&&!L.hidden?.(H)&&(L.enabled?.(H)??!0))}function H0(V,H){if(V.defaultPrevented)return!1;let C=V.composedPath();return C.some(L=>L instanceof Element&&L.matches(K4))||V.key.toLowerCase()==="c"&&String(getSelection())?!1:C[0]===document.body||C.includes(H)}var Y3={ctrl:"key_ctrl",shift:"key_shift",alt:"key_alt",enter:"key_enter",delete:"key_delete"},X3={arrowleft:"\u2190",arrowright:"\u2192",arrowup:"\u2191",arrowdown:"\u2193"};function V0(V,H,C){let L=e=>e==="ctrl"&&C?"\u2318":X3[e]?X3[e]:Y3[e]?v(H,Y3[e]):e.toUpperCase();return V.split("+").map(L).join("+")}var L0=/Mac|iP/.test(navigator.platform),p1=class extends h{constructor(){super(...arguments);this.language="en";this.groups=[];this.disabled=!1;this._key=C=>{let L=this.getRootNode().host;if(this.disabled||!L||!H0(C,L))return;let e=C0(this.groups,this.context,J3(C,L0));e&&(C.preventDefault(),e.run(this.context))}}willUpdate(C){C.has("groups")&&this.setAttribute("role","toolbar")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._key)}render(){return this.groups.map(C=>C.filter(L=>!L.hidden?.(this.context))).filter(C=>C.length).map(C=>d`<div class="group">
            ${C.map(L=>this._button(L))}
          </div>`)}_button(C){let{language:L,context:e}=this,r=v(L,g5(C.label,e)),[M]=C.shortcuts??[],t=M?`${r} (${V0(M,L,L0)})`:r,o=C.count?.(e),a=()=>C.run(e);return d`
      <button
        class=${t1({round:!0,danger:!!C.danger})}
        title=${t}
        aria-label=${r}
        aria-pressed=${q3(C.pressed&&(C.pressed(e)?"true":"false"))}
        ?disabled=${this.disabled||!(C.enabled?.(e)??!0)}
        @click=${a}
      >
        ${S(g5(C.icon,e))}
        ${o?d`<span class="count">${o}</span>`:s}
      </button>
    `}};p1.styles=[k,y`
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
    `],m([l()],p1.prototype,"language",2),m([l({attribute:!1})],p1.prototype,"groups",2),m([l({attribute:!1,hasChanged:()=>!0})],p1.prototype,"context",2),m([l({type:Boolean})],p1.prototype,"disabled",2),p1=m([O("flow-actions")],p1);var{I:j4}=o3,e0=V=>V;var r0=()=>document.createComment(""),K1=(V,H,C)=>{let L=V._$AA.parentNode,e=H===void 0?V._$AB:H._$AA;if(C===void 0){let r=L.insertBefore(r0(),e),M=L.insertBefore(r0(),e);C=new j4(r,M,V,V.options)}else{let r=C._$AB.nextSibling,M=C._$AM,t=M!==V;if(t){let o;C._$AQ?.(V),C._$AM=V,C._$AP!==void 0&&(o=V._$AU)!==M._$AU&&C._$AP(o)}if(r!==e||t){let o=C._$AA;for(;o!==r;){let a=e0(o).nextSibling;e0(L).insertBefore(o,e),o=a}}}return C},u1=(V,H,C=V)=>(V._$AI(H,C),V),q4={},z2=(V,H=q4)=>V._$AH=H,M0=V=>V._$AH,U2=V=>{V._$AR(),V._$AA.remove()};var t0=(V,H,C)=>{let L=new Map;for(let e=H;e<=C;e++)L.set(V[e],e);return L},o0=G1(class extends x1{constructor(V){if(super(V),V.type!==I2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(V,H,C){let L;C===void 0?C=H:H!==void 0&&(L=H);let e=[],r=[],M=0;for(let t of V)e[M]=L?L(t,M):M,r[M]=C(t,M),M++;return{values:r,keys:e}}render(V,H,C){return this.dt(V,H,C).values}update(V,[H,C,L]){let e=M0(V),{values:r,keys:M}=this.dt(H,C,L);if(!Array.isArray(e))return this.ut=M,r;let t=this.ut??=[],o=[],a,n,i=0,A=e.length-1,p=0,x=r.length-1;for(;i<=A&&p<=x;)if(e[i]===null)i++;else if(e[A]===null)A--;else if(t[i]===M[p])o[p]=u1(e[i],r[p]),i++,p++;else if(t[A]===M[x])o[x]=u1(e[A],r[x]),A--,x--;else if(t[i]===M[x])o[x]=u1(e[i],r[x]),K1(V,o[x+1],e[i]),i++,x--;else if(t[A]===M[p])o[p]=u1(e[A],r[p]),K1(V,e[i],e[A]),A--,p++;else if(a===void 0&&(a=t0(M,p,x),n=t0(t,i,A)),a.has(t[i]))if(a.has(t[A])){let Z=n.get(M[p]),F=Z!==void 0?e[Z]:null;if(F===null){let E=K1(V,e[i]);u1(E,r[p]),o[p]=E}else o[p]=u1(F,r[p]),K1(V,e[i],F),e[Z]=null;p++}else U2(e[A]),A--;else U2(e[i]),i++;for(;p<=x;){let Z=K1(V,o[x+1]);u1(Z,r[p]),o[p++]=Z}for(;i<=A;){let Z=e[i++];Z!==null&&U2(Z)}return this.ut=M,z2(V,o),C1}});var i0={numeric_state:(V,H,C)=>`${C} ${l2(V,H.above,H.below)}`,state:(V,H,C)=>{let L=M1(H.entity_id)[0],e=M1(H.to??H.state);return!e.length||e.some($)?C:`${C}: ${e.map(r=>T1(V,L,r)).join(", ")}`}},Y4=["at","event_type","event","topic","id"];function G2(V,H,C){let L=O5(V,C.entity_id);if(Object.hasOwn(i0,H))return i0[H](V,C,L);let e=Y4.map(M=>C[M]).find(M=>M!=null),r=M1(e).filter(M=>!$(M));return[H.replaceAll("_"," "),L,r.join(", ")].filter(Boolean).join(" \xB7 ")}var O5=(V,H)=>M1(H).map(C=>E2(V,C)).join(", ");var X4=["if","choose","parallel","sequence","triggers"],J4=["alias","enabled"];function s2(V,H){let C=K(V,H.started);return H.outcome==="running"?v(V.language,"busy_since",{time:C}):H.outcome==="stopped"?v(V.language,"timed_out"):v(V.language,"done_at",{time:C})}var x2={type:"action",label:"type_action",icon:z1,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],runs:!0,editor:"action",refuses:V=>X4.find(H=>H in V),nameOf:V=>["event","scene"].find(H=>H in V),describe(V,H){let C=H.action??H.service;if(typeof C=="string"){let L=$(H.target)?H.target.entity_id:void 0;return[C,O5(V,L)].filter(Boolean).join(" \xB7 ")}return Object.keys(H).find(L=>!J4.includes(L))??""},explain:(V,H,C)=>s2(V,C)};var C9=["and","or","not"],a0=V=>V.condition??C9.find(H=>H in V);function H9(V){let H=Object.entries(V.details).filter(([C,L])=>C!==""&&L.result&&"state"in L.result);return H.length===1?H[0][1]:void 0}var A0={type:"condition",label:"type_condition",icon:k3,color:"var(--purple-color, #926bc7)",matches:V=>a0(V)!==void 0||"condition"in V,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(V,H)=>G2(V,String(a0(H)),H),explain(V,H,C){let L=(i,A={})=>v(V.language,i,A),e=C.outcome==="yes";if(C.error){let i=B(C.error,V);return L("no_error",{error:i})}let r=H9(C)?.result;if(!r)return L(e?"yes_plain":"no_plain");let M=M1(H.config.entity_id)[0],t=H.config.attribute===void 0?M:void 0,o=T1(V,t,r.state),a=e?l2(V,H.config.above,H.config.below):l2(V,r.wanted_state_above,r.wanted_state_below);if(a)return e?L("yes_limits",{value:o,limits:a}):L("no_value",{value:o,wanted:a});if(e)return L("yes_value",{value:o});let n=M1(H.config.state??r.wanted_state);return!n.length||n.some($)?L("no_plain"):L("no_value",{value:o,wanted:n.map(i=>T1(V,t,i)).join(", ")})}};var Q2=V=>$(V.repeat)?V.repeat:{},n0={type:"repeat",label:"type_repeat",icon:W3,color:"var(--purple-color, #926bc7)",matches:V=>"repeat"in V,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:V=>"while"in Q2(V)||"until"in Q2(V)?"repeat":void 0,clean(V){if(!$(V.repeat))return V;let{sequence:H,...C}=V.repeat;return{...V,repeat:C}},editor(V){let H=Q2(V);return!("for_each"in H)&&typeof H.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:H.count,change:L=>({...V,repeat:L===void 0?null:{count:L}})}]:[{label:"type_repeat",selector:{object:{}},value:H,change:L=>({...V,repeat:L})}]},describe(V,H){let C=Q2(H);if("count"in C)return v(V.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let L=M1(C.for_each).map(e=>$(e)?"\u2026":String(e)).join(", ");return v(V.language,"repeat_each",{items:L})}return v(V.language,"repeat_endless")},explain(V,H,C){let L=C.details.repeat?.result??{},{index:e,count:r,item:M,finished:t}=L;if(t)return v(V.language,"rounds_done",{count:r??0});if(e===void 0)return"";let a=r!=null?M===void 0?"round_of":"round_item":"round",n=$(M)||Array.isArray(M)?"\u2026":M??"";return v(V.language,a,{index:e,count:r??"",item:n})}};var d0={type:"stop",label:"type_stop",icon:z3,color:"var(--quiet)",matches:V=>"stop"in V,ports:()=>[],editor:"action",describe:(V,H)=>H.stop?String(H.stop):"",explain:V=>v(V.language,"stopped")};var p0={type:"trigger",label:"type_trigger",icon:y3,color:"var(--amber-color, #c77700)",starts:!0,matches:V=>"trigger"in V||"platform"in V,ports:()=>["next"],editor:"trigger",describe:(V,H)=>G2(V,String(H.trigger??H.platform),H),explain(V,H,C){let L=K(V,C.started),e=C.details.trigger;if(!e||e.platform===null)return v(V.language,"manual",{time:L});let r=e.entity_id,M=e.to_state;return typeof r=="string"&&M!==void 0&&M!==null?v(V.language,"became",{name:E2(V,r),state:T1(V,r,M),time:L}):v(V.language,"fired",{time:L})}};var m0={type:"variables",label:"type_variables",icon:j3,color:"var(--quiet)",matches:V=>"variables"in V&&!("action"in V),ports:()=>["next","on_error"],editor:"action",describe:(V,H)=>Object.keys(H.variables??{}).join(", "),explain:(V,H,C)=>s2(V,C)};var l0={type:"wait_for_all",label:"type_wait_for_all",icon:s3,color:"var(--quiet)",matches:V=>"wait_for_all"in V,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:V=>v(V.language,"merge"),explain:(V,H,C)=>v(V.language,C.outcome==="running"?"paths_waiting":"paths_in")};var s0=["delay","wait_for_trigger","wait_template"],x0={type:"wait",label:"type_action",icon:G3,color:x2.color,matches:V=>s0.some(H=>H in V),ports:V=>"timeout"in V&&!("delay"in V)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:V=>s0.find(H=>H in V),describe(V,H){if(!("delay"in H))return v(V.language,"wait_event");let C=A3(H.delay),L=C===void 0?"\u2026":m2(V,C);return v(V.language,"wait",{duration:L})},explain(V,H,C){return C.outcome==="no"?v(V.language,"too_late"):C.outcome==="running"?v(V.language,"waiting_since",{time:K(V,C.started)}):C.outcome==="stopped"?s2(V,C):v(V.language,"waited",{duration:m2(V,$2(C))})}};var K2=[p0,A0,d0,n0,l0,m0,x0,x2],V9=new Map(K2.map(V=>[V.type,V])),R1=V=>K2.find(H=>H.matches(V)),w=V=>V9.get(V.type)??x2,c1=V=>w(V).ports(V.config);function v2(V,H){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return w(V).portText?.[H]??C[H]}function y5(V,H){let C=$2(H);return C<.1?"":m2(V,C)}function D(V,H){let C=H.config.alias;if(typeof C=="string"&&C)return C;let L=V.replaceAll("_"," ").trim()||V;return L.charAt(0).toUpperCase()+L.slice(1)}var Z2=(V,H)=>w(H).describe(V,H.config);function w5(V,H,C){return C.outcome==="error"?v(V.language,"failed",{error:B(C.error??"",V)}):C.outcome==="skipped"?v(V.language,"skipped"):C.outcome==="cancelled"?v(V.language,"interrupted"):w(H).explain?.(V,H,C)??""}function j2(V,H,C,L){let e=u2(L,H);return e?w5(V,C,e):v(V.language,L.visits[H]?"times":"not_reached",{count:L.visits[H]??0})}function u2(V,H){return V.steps.findLast(C=>C.node===H)}var L9=["next","then","else","on_error"];function v0(V){let H=[];for(let[C,L]of Object.entries(V))for(let e of L9)for(let r of L.links[e]??[])V[r]&&H.push({from:C,port:e,to:r,back:!1,via:[]});return H}function q2(V,H){let C=new Map;for(let t of H)C.set(t.from,[...C.get(t.from)??[],t]);let L=new Map,e=[],r=Object.keys(V),M=[...r.filter(t=>w(V[t]).starts),...r.filter(t=>!H.some(o=>o.to===t)),...r];for(let t of M){if(L.has(t))continue;L.set(t,"open"),e.push(t);let o=[{id:t,index:0}];for(;o.length;){let a=o[o.length-1],n=C.get(a.id)?.[a.index++];n?L.get(n.to)==="open"?n.back=!0:L.has(n.to)||(L.set(n.to,"open"),e.push(n.to),o.push({id:n.to,index:0})):(L.set(a.id,"closed"),o.pop())}}return e}function Z0(V,H){let C=new Map(V.map(e=>[e,0])),L=H.filter(e=>!e.back);for(let e=!0;e;){e=!1;for(let{from:r,to:M}of L){let t=C.get(r)+1;C.get(M)<t&&(C.set(M,t),e=!0)}}return C}var Y2={next:0,then:-.25,else:.25,on_error:.5};var e9=12,r9=8,c0=V=>V.reduce((H,C)=>H+C,0)/V.length;function u0(V,H,C){let L=-1/0,e=V.map((M,t)=>{let o=Math.max(H[t],L+M.size/2);return L=o+M.size/2+C,o}),r=c0(e.map((M,t)=>H[t]-M));V.forEach((M,t)=>{M.cross=e[t]+r})}function S0(V,H,C,L){let e=q2(V,H),r=Z0(e,H),M=new Map,t=[],o=(A,p,x)=>{let Z={id:A,layer:p,cross:0,size:x};M.set(A,Z),(t[p]??=[]).push(Z)};for(let A of e)o(A,r.get(A),C);let a=[];H.forEach((A,p)=>{if(A.back)return;let x=A.from,Z=Math.sign(Y2[A.port])*(A.port==="on_error"?2:1);for(let F=r.get(A.from)+1;F<r.get(A.to);F++){let E=`#${p}.${F}`;o(E,F,e9),A.via.push(E),a.push([x,E,Z]),x=E}a.push([x,A.to,Z])});let n=new Map,i=new Map;for(let[A,p,x]of a)i.set(A,[...i.get(A)??[],[p,x]]),n.set(p,[...n.get(p)??[],[A,x]]);for(let A of t)u0(A,A.map((p,x)=>x),L);for(let A=0;A<r9;A++){let p=A%2===0,x=p?n:i;for(let Z of p?t:[...t].reverse()){let F=N=>{let G=x.get(N.id);return G?c0(G.map(([X,J])=>M.get(X).cross+(p?1:-1)*J*(C/2))):N.cross},E=new Map(Z.map(N=>[N,F(N)]));Z.sort((N,G)=>E.get(N)-E.get(G)),u0(Z,Z.map(N=>E.get(N)),L)}}return M}var c2=(V,H=20)=>Math.round(V/H)*H;var b5=14,M9=12,S2=(V,[H,C],L)=>[V==="on_error"?H:H+L.main/2,C+Y2[V]*L.cross];function f0(V,H,C){let L=new Map,e=new Map;for(let r of V)e.set(r.to,[...e.get(r.to)??[],r]);for(let[r,M]of e){let[t,o]=H.get(r),a=C.cross/2-M9,n=M.map(A=>{let p=S2(A.port,H.get(A.from),C),x=p[0]<t-C.main/2,Z=x&&A.port!=="on_error"&&Math.abs(p[1]-o)<=a;return{edge:A,straight:Z,at:x?p[1]-o:1/0}});n.sort((A,p)=>A.at-p.at);let i=t9(n,a);n.forEach(({edge:A},p)=>{L.set(A,o+i[p])})}return L}function t9(V,H){let C=V.length,L=V.findIndex(({straight:M})=>M);if(L<0)return h0(C,H);let e=V.map(()=>0);e[L]=V[L].at;for(let M=L+1;M<C;M++){let t=e[M-1]+b5,{straight:o,at:a}=V[M];e[M]=o?Math.max(t,a):t}for(let M=L-1;M>=0;M--)e[M]=e[M+1]-b5;return e[0]>=-H&&e[C-1]<=H?e:h0(C,H)}function h0(V,H){let C=V>1?Math.min(b5,2*H/(V-1)):0;return Array.from({length:V},(L,e)=>(e-(V-1)/2)*C)}var m1={node:5e3,edge:400,label:150,outside:.6,same:800,close:80},q1=class{constructor(H,C,L,e){let[r,M]=[C.main/2,C.cross/2],t=e.map(([i])=>i),o=e.map(([,i])=>i);for(let[i,A]of H)for(let p=0;p<3;p++){let x=r+18+p*14;t.push(i-x,i+x);let Z=M+12+p*14;o.push(A-Z,A+Z)}this.mains=g0(t),this.crosses=g0(o),this.width=this.mains.length;let a=this.width*this.crosses.length;this.along=new Float64Array(a),this.across=new Float64Array(a),this.alongBy=new Int16Array(a),this.acrossBy=new Int16Array(a),this.best=new Float64Array(a*4).fill(1/0),this.from=new Int32Array(a*4);let n=H.map(([,i])=>i);this._addLengths(Math.min(...n),Math.max(...n));for(let[i,A]of H){let p=[i-r-18+2,i+r+18-2,A-M-12+2,A+M+12-2];this._charge(p,m1.edge,m1.edge);let x=[i-r,i+r,A-M,A+M];this._charge(x,m1.node,m1.node)}for(let i of L)this._charge(i,m1.label,m1.label);this._empty={along:this.along.slice(),across:this.across.slice()}}index([H,C]){return j1(this.crosses,C-.01)*this.width+j1(this.mains,H-.01)}spot(H){let C=H%this.width;return[this.mains[C],this.crosses[(H-C)/this.width]]}clear(){this.along.set(this._empty.along),this.across.set(this._empty.across),this.alongBy.fill(0),this.acrossBy.fill(0)}take(H,C){for(let L=1;L<H.length;L++){let e=Math.min(H[L-1],H[L]),r=Math.abs(H[L]-H[L-1])===1,M=r?this.alongBy:this.acrossBy,t=r?this.along:this.across,o=M[e];M[e]=o===0||o===C?C:-1;let a=r?this.crosses:this.mains,n=r?this.width:1,i=r?Math.floor(e/this.width):e%this.width;for(let A of[-1,1])for(let p=i+A;Math.abs((a[p]??1/0)-a[i])<8;p+=A)t[e+(p-i)*n]+=m1.close}}static shared(H,C){return H===0||H===C?0:m1.same}_addLengths(H,C){let{mains:L,crosses:e,width:r}=this;for(let M=0;M<e.length;M++){let o=e[M]<H||e[M]>C?1+m1.outside:1;for(let a=0;a<r;a++){let n=M*r+a;this.along[n]=((L[a+1]??1/0)-L[a])*o,this.across[n]=(e[M+1]??1/0)-e[M]}}}_charge([H,C,L,e],r,M){let{mains:t,crosses:o,width:a}=this,[n,i]=[j1(t,H),j1(t,C)],[A,p]=[j1(o,L),j1(o,e)];for(let x=A;x<p;x++)for(let Z=Math.max(0,n-1);Z<i;Z++)this.along[x*a+Z]+=r;for(let x=Math.max(0,A-1);x<p;x++)for(let Z=n;Z<i;Z++)this.across[x*a+Z]+=M}};function g0(V){return V.sort((H,C)=>H-C),V.filter((H,C)=>!C||H-V[C-1]>.01)}function j1(V,H){let[C,L]=[0,V.length];for(;C<L;){let e=Math.floor((C+L)/2);V[e]<H?C=e+1:L=e}return C}var h2={corner:60,crossing:90,touch:400},o9=1.2,F1=0,P5=1;function O0(V,H,C,L,e){let{width:r,mains:M,crosses:t,along:o,across:a,alongBy:n,acrossBy:i}=V,{best:A,from:p}=V,x=[1,r,-1,-r],Z=[H*4+C],[F,E]=[L%r,Math.floor(L/r)],N=c=>Math.abs(M[c%r]-M[F])+Math.abs(t[Math.floor(c/r)]-t[E]),G=new k5,X=H*4+C;A[X]=0,p[X]=-1,G.push(X,0);let J=c=>c!==0&&c!==e,r2=(c,_,W)=>{let A1=c%r?n[c-1]:0,Q=c>=r?i[c-r]:0,M2=Number(J(A1))+Number(J(n[c])),s1=Number(J(Q))+Number(J(i[c]));if(!M2&&!s1)return 0;if(_!==W)return h2.touch;let t2=W%2===F1?s1:M2;return t2===2?h2.crossing:t2?h2.touch:0},u=(c,_,W,A1)=>{_>=A[c]-.001||(A[c]===1/0&&Z.push(c),A[c]=_,p[c]=W,G.push(c,_+A1*o9))},g={points:[H,L],cost:1/0};for(let c=G.pop();c!==void 0;c=G.pop()){let _=Math.floor(c/4),W=c%4;if(_===L&&W===F1){g={points:i9(c,p),cost:A[c]};break}let A1=A[c];for(let Q=0;Q<4;Q++){if((Q+2)%4===W)continue;let M2=_%r;if(Q===0&&M2===r-1||Q===2&&!M2)continue;let s1=_+x[Q];if(s1<0||s1>=o.length)continue;let t2=Math.min(_,s1),U5=Q%2===F1,k4=A1+(U5?o:a)[t2]+q1.shared((U5?n:i)[t2],e)+(W===Q?0:h2.corner)+r2(_,W,Q);u(s1*4+Q,k4,c,N(s1))}_===L&&W%2===P5&&u(L*4+F1,A1+h2.corner+r2(L,W,F1),c,0)}for(let c of Z)A[c]=1/0;return g}function i9(V,H){let C=[];for(let L=V;L>=0;L=H[L]){let e=Math.floor(L/4);C.at(-1)!==e&&C.push(e)}return C.reverse()}var k5=class{constructor(){this._states=[];this._costs=[]}push(H,C){let[L,e]=[this._states,this._costs],r=L.length;for(;r;){let M=Math.floor((r-1)/2);if(e[M]<=C)break;L[r]=L[M],e[r]=e[M],r=M}L[r]=H,e[r]=C}pop(){let[H,C]=[this._states,this._costs],L=H[0],e=H.pop(),r=C.pop();if(e===void 0||r===void 0||!H.length)return L;let M=0;for(;;){let t=M*2+1;if(t>=H.length||(t+1<H.length&&C[t+1]<C[t]&&t++,C[t]>=r))break;H[M]=H[t],C[M]=C[t],M=t}return H[M]=e,C[M]=r,L}};var a9=2,A9=80;function y0(V,H,C,L){let e=f0(V,H,C),r=new Map,M=V.map(n=>{let i=S2(n.port,H.get(n.from),C),A=[H.get(n.to)[0]-C.main/2,e.get(n)],p=n.port==="on_error",x=`${n.from} ${n.port}`;return r.has(x)||r.set(x,r.size+1),{edge:n,start:i,end:A,out:p?[i[0],i[1]+18]:[i[0]+18,i[1]],into:[A[0]-18,A[1]],direction:p?P5:F1,by:r.get(x),order:Math.abs(A[0]-i[0])+Math.abs(A[1]-i[1])*2+(n.back||A[0]<i[0]?1e6:0)}}),t=new q1([...H.values()],C,L,M.flatMap(({out:n,into:i})=>[n,i])),o=new Map,a=({out:n,into:i,direction:A,by:p})=>O0(t,t.index(n),A,t.index(i),p);for(let n of[...M].sort((i,A)=>i.order-A.order)){let i=a(n);o.set(n.edge,i),t.take(i.points,n.by)}for(let n=0;n<a9&&M.length<=A9;n++)for(let i of M){t.clear();for(let A of M)A!==i&&t.take(o.get(A.edge).points,A.by);o.set(i.edge,a(i))}return M.map(({edge:n,start:i,end:A,by:p})=>{let x=o.get(n).points.map(Z=>t.spot(Z));return{edge:n,by:p,corners:n9([i,...x,A])}})}var n9=V=>V.filter((H,C)=>{let[L,e]=[V[C-1],V[C+1]];return!L||!e?!0:!(X2(L[0],H[0])&&X2(H[0],e[0])||X2(L[1],H[1])&&X2(H[1],e[1]))}),X2=(V,H)=>Math.abs(V-H)<.01;function k0(V,H){let{points:C}=V,L=C.length-1,e=C.slice(1).map((M,t)=>{let o=C[t];return{from:o,to:M,over:o.y===M.y?d9(V,o,M,H):[]}}),r=`M ${E1(C[0])}`;return e.forEach(({from:M,to:t,over:o},a)=>{let n=t.x>M.x?5:-5;for(let p of o)r+=` L ${E1({x:p-n,y:t.y})}`,r+=` A 5 5 0 0 ${n>0?1:0} ${E1({x:p+n,y:t.y})}`;let i=e[a+1];if(!i){r+=` L ${E1(C[L])}`;return}let A=Math.min(8,B5(M,t)/2,B5(t,i.to)/2,...o.map(p=>Math.abs(t.x-p)-5),...i.over.map(p=>Math.abs(t.x-p)-5));r+=` L ${E1(w0(t,M,A))}`,r+=` Q ${E1(t)} ${E1(w0(t,i.to,A))}`}),r}function d9(V,H,C,L){let e=C.x>H.x,[r,M]=e?[H.x,C.x]:[C.x,H.x],t=new Set;for(let{points:a,by:n}of L)if(n!==V.by)for(let i=1;i<a.length;i++){let[A,p]=[a[i-1],a[i]],x=A.x===p.x,Z=A.x<r+5+1||A.x>M-5-1;!x||Z||Math.min(A.y,p.y)<H.y&&Math.max(A.y,p.y)>H.y&&t.add(A.x)}let o=-1/0;return[...t].sort((a,n)=>e?a-n:n-a).filter(a=>Math.abs(a-o)<10?!1:(o=a,!0))}var B5=(V,H)=>Math.abs(V.x-H.x)+Math.abs(V.y-H.y);function w0(V,H,C){let L=C/(B5(V,H)||1);return{x:V.x+(H.x-V.x)*L,y:V.y+(H.y-V.y)*L}}var b0=V=>Math.round(V*10)/10,E1=({x:V,y:H})=>`${b0(V)} ${b0(H)}`;var p9=110,J2={width:48,short:36,height:18},P0={right:76,down:72};function m9(V,H){let C=new Map;for(let L of Object.keys(V)){let e=H?.[L];if(!Array.isArray(e)||!e.slice(0,2).every(Number.isFinite)||e.length<2)return;C.set(L,{x:e[0],y:e[1]})}return C}function l9(V,H,C,L,e){let r=new Map;if(L){q2(V,H);for(let[M,{x:t,y:o}]of L)r.set(M,[t+C.main/2,o+C.cross/2])}else{let M=S0(V,H,C.cross,e),t=Math.min(...Object.keys(V).map(o=>M.get(o).cross));for(let{id:o,layer:a,cross:n}of M.values())r.set(o,[a*(C.main+p9)+C.main/2,c2(n-t)+C.cross/2])}return r}var s9=({x:V,y:H},C)=>C?{x:V+6,y:H+12}:{x:V+12,y:H-J2.height-2};function f2(V,H,C=!1,L=null,e={x:0,y:0}){let r=Object.keys(V);if(!r.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}};let M=([u,g])=>C?{x:g,y:u}:{x:u,y:g},t=C?{main:H.height,cross:H.width}:{main:H.width,cross:H.height},o=v0(V),a=C?void 0:m9(V,L),n=l9(V,o,t,a,C?P0.down:P0.right),i=new Map(r.map(u=>[u,n.get(u)])),A=new Set(o.map(({from:u,port:g})=>`${u} ${g}`)),p=r.flatMap(u=>c1(V[u]).map(g=>{let c=M(S2(g,i.get(u),t)),_=s9(c,C!==(g==="on_error"));return{from:u,port:g,at:c,label:_}})),x=p.filter(({from:u,port:g})=>g!=="next"&&A.has(`${u} ${g}`)).map(({port:u,label:{x:g,y:c}})=>{let _=u==="on_error"?J2.short:J2.width,[W,A1]=[g+_,c+J2.height];return C?[c,A1,g,W]:[g,W,c,A1]}),Z=y0(o,i,t,x).map(({corners:u,by:g})=>({by:g,points:u.map(M)})),F=[...i].map(([u,g])=>{let{x:c,y:_}=M(g);return[u,{x:c-H.width/2,y:_-H.height/2}]}),E=[...Z.flatMap(({points:u})=>u),...F.flatMap(([,{x:u,y:g}])=>[{x:u,y:g},{x:u+H.width,y:g+H.height}])],[N,G]=[E.map(({x:u})=>u),E.map(({y:u})=>u)],X={x:e.x-Math.min(...N),y:e.y-Math.min(...G)},J=({x:u,y:g})=>({x:u+X.x,y:g+X.y}),r2=Z.map(({by:u,points:g})=>({by:u,points:g.map(J)}));return{width:Math.max(...N)+X.x,height:Math.max(...G)+X.y,nodes:new Map(F.map(([u,g])=>[u,J(g)])),links:o.map(({from:u,port:g,to:c},_)=>({from:u,port:g,to:c,path:k0(r2[_],r2)})),exits:p.map(u=>({...u,at:J(u.at),label:J(u.label)})),origin:X}}var _0=()=>!1;function B0(V){_0=V}function R(V,...H){_0()&&console.log(`Flows: ${V}`,...H)}var T0="flow-panel-";function T5(V,H=[]){try{let C=localStorage.getItem(T0+V),L=C===null?H:JSON.parse(C);return Array.isArray(L)?L.map(String):H}catch{return H}}function R5(V,H){try{localStorage.setItem(T0+V,JSON.stringify(H))}catch{}}var x9=14;function v9(V){let H=20*V;for(;H<x9;)H*=2;return H}var R0={name:"grid",label:"grid",icon:b3,behind:!0,wide:!0,render:({drawing:{origin:V},view:{x:H,y:C,zoom:L}})=>{let e=v9(L),r=(M,t)=>M+t*L-e/2;return d`
      <div
        class="grid"
        style="background-size:${e}px ${e}px;
        background-position:${r(H,V.x)}px ${r(C,V.y)}px"
      ></div>
    `}};var T={width:230,height:84},D1=24,F0=.1,Z9=2,E0=(V,H,C)=>Math.min(C,Math.max(H,V));function $0(V,H,C,L,e){let{width:r,height:M}=V,t=Math.min((r-2*D1)/H.width,(M-2*D1)/H.height),o=E0(t,e?F0:.85,1),a=(n,i,A,p,x)=>i*o<=n-2*D1?(n-i*o)/2:A?D1:n/2-(p+x)*o;return{x:a(r,H.width,!L,C.x,T.width/2),y:a(M,H.height,L,C.y,T.height/2),zoom:o}}function D0({x:V,y:H,zoom:C},L,{x:e,y:r}){let M=E0(C*L,F0,Z9),t=M/C;return{x:e-(e-V)*t,y:r-(r-H)*t,zoom:M}}var N0=({x:V,y:H,zoom:C},{width:L,height:e})=>({x:(L/2-V)/C,y:(e/2-H)/C}),W0=({zoom:V},{x:H,y:C},{width:L,height:e})=>({x:L/2-H*V,y:e/2-C*V,zoom:V});function I0({x:V,y:H,zoom:C},L,e){let r=(M,t,o)=>M<D1?D1-M:Math.min(0,o-D1-M-t*C);return{x:r(V+L.x*C,T.width,e.width),y:r(H+L.y*C,T.height,e.height)}}var O2=400,F5=16,$1=12;function z0(V,H,C){let L=V.x+V.width+F5,e=V.x-F5-O2,r=C.x+C.width-$1-O2,M=L>r&&e>=C.x+$1?e:Math.min(L,r),t=C.y+C.height-$1-H;return{x:Math.max(M,C.x+$1),y:Math.max(Math.min(V.y,t),C.y+$1)}}function U0(V,H){let C=F5+O2+$1,L=H.x+H.width-V.x-V.width;return L>=C||V.x-H.x>=C?0:Math.max(L-C,Math.min(0,H.x+$1-V.x))}var C5=40,I=class extends h{constructor(){super(...arguments);this.language="en";this.nodes={};this.selected=[];this.narrow=!1}_at(C){let L=this._svg.getScreenCTM().inverse(),{x:e,y:r}=new DOMPoint(C.clientX,C.clientY).matrixTransform(L);return{x:e,y:r}}_down(C){if(C.pointerType==="mouse"&&C.button!==0)return;this._svg.setPointerCapture(C.pointerId);let L=this._at(C),e=N0(this.view,this.size),r=C.target instanceof Element&&C.target.matches(".frame");this._grip=r?{x:e.x-L.x,y:e.y-L.y}:{x:0,y:0},this._drag(C)}_drag(C){if(!this._grip)return;let{x:L,y:e}=this._at(C),r={x:L+this._grip.x,y:e+this._grip.y};this.dispatchEvent(new CustomEvent("center",{detail:r}))}_up(){this._grip=void 0}render(){let{drawing:C,view:L,size:e}=this;if(!C.width)return s;let r=[-C5,-C5,C.width+2*C5,C.height+2*C5];return d`
      <div
        class="card"
        title=${v(this.language,"minimap_help")}
        aria-hidden="true"
      >
        <svg
          viewBox=${r.join(" ")}
          @pointerdown=${this._down}
          @pointermove=${this._drag}
          @pointerup=${this._up}
          @pointercancel=${this._up}
        >
          ${C.links.map(({path:M})=>H1`<path d=${M}></path>`)}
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
    `}_node(C,{x:L,y:e}){let r=this.nodes[C];if(!r)return s;let{run:M}=this,t={node:!0,selected:this.selected.includes(C),quiet:M?!M.visits[C]:!r.enabled,failed:!!M&&u2(M,C)?.outcome==="error"};return H1`
      <rect class=${t1(t)} style="--tint:${w(r).color}"
        x=${L} y=${e} width=${T.width} height=${T.height} rx="12"></rect>`}};I.styles=[k,y`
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
    `],m([l()],I.prototype,"language",2),m([l({attribute:!1})],I.prototype,"nodes",2),m([l({attribute:!1})],I.prototype,"run",2),m([l({attribute:!1})],I.prototype,"selected",2),m([l({type:Boolean,reflect:!0})],I.prototype,"narrow",2),m([l({attribute:!1})],I.prototype,"drawing",2),m([l({attribute:!1})],I.prototype,"view",2),m([l({attribute:!1})],I.prototype,"size",2),m([V1("svg")],I.prototype,"_svg",2),I=m([O("flow-minimap")],I);var G0={name:"minimap",label:"minimap",icon:T3,render:({hass:V,flow:H,run:C,selected:L,narrow:e,drawing:r,view:M,size:t,centerOn:o})=>{let a=n=>o(n.detail);return d`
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
    `}};var H5=[R0,G0];var Q0=({name:V,label:H,icon:C,wide:L})=>({label:H,icon:C,hidden:e=>!!L&&e.narrow,pressed:e=>e.shown.includes(V),run:e=>e.toggle(V)});var K0={label:"snap",icon:B3,pressed:V=>V.snapping,hidden:V=>V.narrow||!V.editing,run:V=>V.toggleSnap()};var j0={label:"zoom_fit",icon:O3,run:V=>V.fitAll()};var q0={label:"zoom_in",icon:U1,run:V=>V.zoomMiddle(1.25)};var Y0={label:"zoom_out",icon:F3,run:V=>V.zoomMiddle(.8)};var X0=[[q0,Y0,j0],[K0,...H5.map(Q0)]];var J0=V=>H=>{H.stopPropagation(),V()},C7=({from:V,port:H,at:C},L,e,r)=>d`
  <button
    class=${t1({dot:!0,failed:H==="on_error",active:e})}
    data-from=${V}
    data-port=${H}
    style="left:${C.x}px;top:${C.y}px"
    title=${L}
    aria-label=${L}
    @click=${J0(r)}
  ></button>
`,H7=({x:V,y:H},C,L)=>d`
  <button
    class="remove round card"
    style="left:${V}px;top:${H}px"
    title=${C}
    aria-label=${C}
    @click=${J0(L)}
  >
    ${S(j)}
  </button>
`;var o1=class extends h{constructor(){super(...arguments);this.close="";this._height=0;this._resize=new ResizeObserver(()=>{this._height=this._section.offsetHeight})}firstUpdated(){this._resize.observe(this._section)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._section)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_close(){this.dispatchEvent(new CustomEvent("closed"))}render(){let{x:C,y:L}=z0(this.node,this._height,this.space);return d`
      <section
        class="card"
        style="left:${Math.round(C)}px;top:${Math.round(L)}px;
        max-height:${this.space.height-24}px"
      >
        <button
          class="round"
          title=${this.close}
          aria-label=${this.close}
          @click=${this._close}
        >
          ${S(j)}
        </button>
        <div class="cards"><slot></slot></div>
      </section>
    `}};o1.styles=[k,y`
      section {
        position: absolute;
        display: flex;
        flex-direction: column;
        width: ${O2}px;
        background: var(--primary-background-color, #fafafa);
        box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
      }
      .round {
        flex: none;
        align-self: flex-end;
        width: 36px;
        height: 36px;
        margin: 4px 4px 0 0;
      }
      .cards {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 0;
        padding: 4px 12px 12px;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
    `],m([l({attribute:!1})],o1.prototype,"node",2),m([l({attribute:!1})],o1.prototype,"space",2),m([l()],o1.prototype,"close",2),m([f()],o1.prototype,"_height",2),m([V1("section")],o1.prototype,"_section",2),o1=m([O("flow-beside")],o1);var i1=V=>({x:V.clientX,y:V.clientY});var V7=(V,H)=>{let C=H.target instanceof Element&&H.target.closest(".dot");if(!C)return;let{from:L,port:e}=C.dataset;return V.from=V.drawing.exits.find(M=>M.from===L&&M.port===e),V.pointer=void 0,{move(M){V.pointer=V.inside(M)},end(M){V.pointer&&V.connect(M&&V.nodeUnder(M))},stop:()=>{V.from=V.pointer=void 0}}};var L7=(V,H)=>{let C=V.nodeAt(H.target);if(!V.editing||V.narrow||V.from||!C)return;let L=i1(H),e=V.selected.includes(C)?V.selected:[C],r=t=>{let{nodes:o,origin:a}=V.drawing,{x:n,y:i}=o.get(t);return{x:n-a.x,y:i-a.y}},M=new Map(e.map(t=>[t,r(t)]));return{move(t){let{zoom:o}=V.view,{x:a,y:n}=M.get(C),i=V.snapping?20:1,A={x:c2(a+(t.x-L.x)/o,i)-a,y:c2(n+(t.y-L.y)/o,i)-n},p=r(C);if(p.x===a+A.x&&p.y===n+A.y)return;let x=e.map(Z=>{let F=M.get(Z);return[Z,[F.x+A.x,F.y+A.y]]});V.tell("nodes-moved",Object.fromEntries(x))}}};var V5=V=>({move:(H,C)=>V.pan(H.x-C.x,H.y-C.y)});var e7=(V,H)=>{if(!V.editing||!H.shiftKey||V.nodeAt(H.target))return;let C=V.inside(i1(H)),L=()=>{V.box=void 0};return{move(e){V.box={from:C,to:V.inside(e)}},end(e){let{box:r}=V;L(),e&&r&&V.tell("node-selected",u9(V.drawing.nodes,r))},stop:L}};function u9(V,{from:H,to:C}){let L=(e,r,M,t)=>e<Math.max(M,t)&&e+r>Math.min(M,t);return[...V].filter(([,{x:e,y:r}])=>L(e,T.width,H.x,C.x)&&L(r,T.height,H.y,C.y)).map(([e])=>e)}var r7=[V7,L7,e7,V5];var M7=V=>({move(H,C,L){if(!L)return;let e=r=>Math.hypot(r.x-L.x,r.y-L.y)||1;V.pan((H.x-C.x)/2,(H.y-C.y)/2),V.zoomAt(e(H)/e(C),{x:(H.x+L.x)/2,y:(H.y+L.y)/2})}});var t7=H1`
  <defs>
    ${["","-taken","-failed"].map(V=>H1`
        <marker id="arrow${V}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${V}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function o7({port:V,taken:H,path:C},L){let e=V==="on_error";return H1`
    <path class=${["link",H&&"taken",e&&"failed",L&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end="url(#arrow${e?"-failed":H?"-taken":""})"></path>`}var i7=({from:V,port:H,to:C,path:L},e)=>H1`
  <path class="grip" d=${L}
    @click=${r=>e(r,{from:V,port:H,to:C})}></path>`;function a7(V,H,C){if(!V||!H)return s;let{x:L,y:e}=V.at,M=C!==(V.port==="on_error")?`V ${(e+H.y)/2} H ${H.x} V ${H.y}`:`H ${(L+H.x)/2} V ${H.y} H ${H.x}`;return H1`<path class="link chosen" d="M ${L} ${e} ${M}"></path>`}function A7(V){let H=document.createElementNS("http://www.w3.org/2000/svg","path");return H.setAttribute("d",V),H.getPointAtLength(H.getTotalLength()/2)}function n7(V,{id:H,node:C,place:L,run:e,selected:r,refused:M,click:t,focus:o}){let a=w(C),n=e?.visits[H]??0,i=e?u2(e,H)?.outcome:void 0,A=e?j2(V,H,C,e):Z2(V,C);return d`
    <button
      class=${t1({node:!0,card:!0,[`is-${i}`]:!!i,unreached:!!e&&!n,disabled:!C.enabled,selected:r,refused:M})}
      data-id=${H}
      style="left:${L.x}px;top:${L.y}px;--tint:${a.color}"
      aria-pressed=${r?"true":"false"}
      title=${A}
      @click=${t}
      @focus=${o}
    >
      <span class="kind"
        >${S(a.icon,v(V.language,a.label))}</span
      >
      <span class="words">
        <span class="title">${D(H,C)}</span>
        <span class="line">
          ${!e&&!C.enabled?v(V.language,"disabled"):A}
        </span>
      </span>
      ${i?d`
              <span class="badge outcome-${i}">
                ${S(Q1[i])}
                ${n>1?d`<span class="count">${n}×</span>`:s}
              </span>
            `:s}
    </button>
  `}var d7=y`
  :host {
    display: block;
    position: relative;
    overflow: clip;
  }
  .stage {
    position: absolute;
    inset: 0;
    /* Not hidden: then the browser can still scroll it, such as to a node that gets the
       focus. We move the drawing in another way, and both together shift it twice. */
    overflow: clip;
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
    width: ${T.width}px;
    height: ${T.height}px;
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
  .away {
    visibility: hidden;
  }
  .zoom {
    position: absolute;
    right: 12px;
    bottom: 12px;
    display: flex;
    padding: 2px;
  }
`;var c9=5,p7=56,S9=50,m7=60,h9=({nodes:V,layout:H},C)=>f2(V,T,C,H),f9=({from:V,to:H})=>d`
  <div
    class="box"
    style="left:${Math.min(V.x,H.x)}px;top:${Math.min(V.y,H.y)}px;
    width:${Math.abs(V.x-H.x)}px;height:${Math.abs(V.y-H.y)}px"
  ></div>
`,b=class extends h{constructor(){super(...arguments);this.draw=h9;this.selected=[];this.beside=!1;this.narrow=!1;this.editing=!1;this.view={x:0,y:0,zoom:1};this.drawing=f2({},T);this.shown=T5("overlays");this.snapping=T5("snap",["on"]).length>0;this._size={width:0,height:0};this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>{let{width:C,height:L}=this._stage.getBoundingClientRect();this._size={width:C,height:L},this._untouched&&this._fit()});this._wheel=C=>{C.preventDefault(),C.ctrlKey||C.metaKey?this.zoomAt(Math.exp(-C.deltaY/200),i1(C)):this.pan(-C.deltaX,-C.deltaY)};this._choose=(C,L)=>{this._dragging||this.from||(C.stopPropagation(),this._link=L,this.updateComplete.then(()=>this._removeButton?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this.from=this.box=this._link=this._gesture=void 0),!C.has("flow")&&!C.has("narrow"))return;let L=C.get("flow"),e=L?.flow_id===this.flow.flow_id&&!C.has("narrow");if(e&&L.nodes===this.flow.nodes&&L.layout===this.flow.layout)return;let{origin:r}=this.drawing,M=performance.now();this.drawing=this.draw(this.flow,this.narrow);let t=Math.round(performance.now()-M);if(t>S9&&R(`drawing took ${t} ms`,this.flow.flow_id),this._untouched=!e||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!L?.layout)return;let{x:o,y:a,zoom:n}=this.view,i=this.drawing.origin;this.view={x:o+(r.x-i.x)*n,y:a+(r.y-i.y)*n,zoom:n}}get places(){let{nodes:C,origin:L}=this.drawing;return Object.fromEntries([...C].map(([e,{x:r,y:M}])=>[e,[Math.round(r-L.x),Math.round(M-L.y)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit(),(C.has("selected")||C.has("beside"))&&this._makeRoom()}get _beside(){let[C,...L]=this.selected,e=this.drawing.nodes.get(C??"");if(!this.beside||!e||L.length)return;let{x:r,y:M,zoom:t}=this.view;return{x:r+e.x*t,y:M+e.y*t,width:T.width*t,height:T.height*t}}get _free(){let C=this.editing?p7:0,{width:L,height:e}=this._size;return{x:0,y:C,width:L,height:e-C-m7}}_makeRoom(){let C=this._beside;if(!C||!this._size.width)return;let L=U0(C,this._free);L&&this.pan(L,0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,L={}){return v(this.hass.language,C,L)}_fit(C=!!this.drawing.frames&&!this.narrow){let L=this._space,e=this.drawing;if(!L.width||!L.height||!e.width)return;let r=Object.keys(this.flow.nodes).find(a=>this._starts(a)),M=r&&e.nodes.get(r)||{x:0,y:0},t=C?{...L,height:L.height-m7}:L,o=$0(t,e,M,this.narrow,C);this.view={...o,y:o.y+L.top}}get _space(){let{width:C,height:L}=this._stage.getBoundingClientRect(),e=this.editing&&!this.narrow?p7:0;return{width:C,height:L-e,top:e}}fitAll(){this._fit(!0)}_starts(C){let L=this.flow.nodes[C];return!!(L&&w(L).starts)}zoomAt(C,L){let e=this._stage.getBoundingClientRect();this._untouched=!1,this.view=D0(this.view,C,{x:L.x-e.x,y:L.y-e.y})}zoomMiddle(C){let{x:L,y:e,width:r,height:M}=this._stage.getBoundingClientRect();this.zoomAt(C,{x:L+r/2,y:e+M/2})}pan(C,L){this._untouched=!1,this.view={...this.view,x:this.view.x+C,y:this.view.y+L}}toggle(C){let L=this.shown.filter(e=>e!==C);this.shown=L.length<this.shown.length?L:[...L,C],R5("overlays",this.shown)}toggleSnap(){this.snapping=!this.snapping,R5("snap",this.snapping?["on"]:[])}nodeAt(C){return(C instanceof Element?C.closest(".node"):null)?.dataset.id}nodeUnder({x:C,y:L}){return this.nodeAt(this.renderRoot.elementFromPoint(C,L))}inside({x:C,y:L}){let e=this._stage.getBoundingClientRect(),{view:r}=this;return{x:(C-e.x-r.x)/r.zoom,y:(L-e.y-r.y)/r.zoom}}connect(C){let L=this.from;this.from=this.pointer=void 0,!(!L||!C||C===L.from||this._starts(C))&&this.tell("connected",{from:L.from,port:L.port,to:C})}tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}_remove(){let C=this._link;this._link=void 0,C&&this.tell("disconnected",C)}_key(C){C.key==="Escape"&&(!this.from&&!this._link&&this._beside&&this._unchoose(),this.from=this._link=void 0),!(!this._link||C.key!=="Delete"&&C.key!=="Backspace")&&(C.preventDefault(),this._remove())}_down(C){if(!(C.pointerType==="mouse"&&C.button!==0)){if(this._pointers.set(C.pointerId,i1(C)),this._pointers.size>1){this._gesture?.stop?.(),this.from=this.pointer=void 0,this._gesture=M7(this);return}this._pressed=i1(C),this._dragging=!1;for(let L of r7)if(this._gesture=L(this,C))break;this.from&&(this._link=void 0)}}_drag(C){let L=this._pointers.get(C.pointerId);if(!L)return;let e=i1(C);if(!this._dragging&&this._pressed){if(Math.hypot(e.x-this._pressed.x,e.y-this._pressed.y)<c9)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}this._pointers.set(C.pointerId,e);let r=[...this._pointers].find(([M])=>M!==C.pointerId)?.[1];this._gesture?.move(e,L,r)}_up(C){this._pointers.delete(C.pointerId)&&(this._gesture?.end?.(C.type==="pointerup"?i1(C):void 0),this._gesture=this._pointers.size?V5(this,C):void 0,this.requestUpdate())}_unchoose(){this.tell("node-selected",[])}_clickEmpty(C){this._click(C)}_stopConnecting(){this.from=void 0}_click(C,L){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this.from){this.connect(L);return}if(L&&this.editing&&(C.shiftKey||C.ctrlKey||C.metaKey)){let e=this.selected.filter(M=>M!==L),r=e.length===this.selected.length;this.tell("node-selected",r?[...e,L]:e);return}this.tell("node-selected",L?[L]:[])}show(C){let L=this.drawing.nodes.get(C);if(!L||this._pointers.size)return;let e=this._space,{x:r,y:M}=I0({...this.view,y:this.view.y-e.top},L,e);(r||M)&&this.pan(r,M),this._makeRoom()}render(){let{x:C,y:L,zoom:e}=this.view,r=this.drawing,M=new Set(this.run?.links.map(p=>p.join(" "))),t=r.links.map(p=>({...p,taken:M.has(`${p.from} ${p.port} ${p.to}`)}));t.sort((p,x)=>Number(p.taken)-Number(x.taken));let o=new Set(r.links.map(p=>`${p.from} ${p.port}`)),a=r.exits.filter(({from:p,port:x})=>x!=="next"&&(o.has(`${p} ${x}`)||this.editing&&x!=="on_error")),n=p=>p.from===this._link?.from&&p.port===this._link.port&&p.to===this._link.to,i=t.find(n),A=i&&A7(i.path);return d`
      <div
        class=${t1({stage:!0,traced:!!this.run,connecting:!!this.from})}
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
            ${t7} ${t.map(p=>o7(p,p===i))}
            ${this.editing?t.map(p=>i7(p,this._choose)):s}
            ${a7(this.from,this.pointer,this.narrow)}
          </svg>
          ${a.map(({label:p,port:x,from:Z})=>d`
              <span class="label" style="left:${p.x}px;top:${p.y}px">
                ${this._text(v2(this.flow.nodes[Z],x))}
              </span>
            `)}
          ${o0(r.nodes,([p])=>p,([p,x])=>this._node(p,x))}
          ${this.editing?r.exits.map(p=>this._dot(p)):s}
          ${i&&A?H7(A,this._text("disconnect",{name:this._name(i.to)}),()=>this._remove()):s}
          ${this.box?f9(this.box):s}
        </div>
      </div>
      ${this.editing&&!r.nodes.size?d`<div class="hint words card" role="status">
              ${this._text("new_flow_help")}
            </div>`:s}
      ${this.from?d`
              <div class="hint card" role="status">
                ${this._text("connect_to",{name:this._name(this.from.from)})}
                <button
                  class="round"
                  title=${this._text("cancel")}
                  aria-label=${this._text("cancel")}
                  @click=${this._stopConnecting}
                >
                  ${S(j)}
                </button>
              </div>
            `:s}
      ${this._overlays(!1)}
      <flow-actions
        class="zoom card"
        .language=${this.hass.language}
        .groups=${X0}
        .context=${this}
      ></flow-actions>
      ${this._window()}
    `}_window(){let C=this._beside;if(!C)return s;let L=this._dragging&&this._pointers.size>0;return d`
      <flow-beside
        class=${L?"away":""}
        .node=${C}
        .space=${this._free}
        .close=${this._text("close")}
        @closed=${this._unchoose}
      >
        <slot></slot>
      </flow-beside>
    `}_overlays(C){return H5.filter(L=>this.shown.includes(L.name)&&!!L.behind===C&&!(L.wide&&this.narrow)).map(L=>L.render(this._overlayContext))}get _overlayContext(){let{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o}=this;return{hass:C,flow:L,run:e,selected:r,narrow:M,drawing:t,view:o,size:this._size,centerOn:a=>{this._untouched=!1,this.view=W0(this.view,a,this._size)}}}_name(C){return D(C,this.flow.nodes[C])}_dot(C){let{from:L,port:e}=C,r=this._text("connect",{name:this._name(L),port:this._text(v2(this.flow.nodes[L],e))}),M=this.from?.from===L&&this.from.port===e;return C7(C,r,M,()=>{this._dragging=!1,this.from=C})}_frame(C){let{x:L,y:e,width:r,height:M}=C;return d`
      <section
        class="frame"
        data-id=${C.id}
        style="left:${L}px;top:${e}px;width:${r}px;height:${M}px"
      >
        ${this.head?.(C)}
      </section>
    `}_node(C,L){let e=this.flow.nodes[C];return e?n7(this.hass,{id:C,node:e,place:L,run:this.run,selected:this.selected.includes(C),refused:!!this.from&&(this._starts(C)||this.from?.from===C),click:r=>this._click(r,C),focus:()=>this.show(C)}):s}};b.styles=[k,d7],m([l({attribute:!1})],b.prototype,"hass",2),m([l({attribute:!1})],b.prototype,"flow",2),m([l({attribute:!1})],b.prototype,"run",2),m([l({attribute:!1})],b.prototype,"draw",2),m([l({attribute:!1})],b.prototype,"head",2),m([l({attribute:!1})],b.prototype,"selected",2),m([l({type:Boolean})],b.prototype,"beside",2),m([l({type:Boolean,reflect:!0})],b.prototype,"narrow",2),m([l({type:Boolean,reflect:!0})],b.prototype,"editing",2),m([f()],b.prototype,"from",2),m([f()],b.prototype,"pointer",2),m([f()],b.prototype,"box",2),m([f()],b.prototype,"view",2),m([f()],b.prototype,"shown",2),m([f()],b.prototype,"snapping",2),m([f()],b.prototype,"_size",2),m([f()],b.prototype,"_link",2),m([V1(".stage")],b.prototype,"_stage",2),m([V1(".remove")],b.prototype,"_removeButton",2),b=m([O("flow-canvas")],b);var E5=V=>({all:V,node:V.filter(H=>H.node),others:V.filter(H=>!H.node)});var S1=class extends h{constructor(){super(...arguments);this.cards=[];this.narrow=!1}render(){let{context:C}=this;return this.cards.map(L=>L.shows?.(C)??!0?L.render(C):s)}};S1.styles=[k,v1,Z1],m([l({attribute:!1})],S1.prototype,"cards",2),m([l({attribute:!1,hasChanged:()=>!0})],S1.prototype,"context",2),m([l({type:Boolean,reflect:!0})],S1.prototype,"narrow",2),S1=m([O("flow-cards")],S1);var h1=V=>V.layout;function L5(V,H){let C=V;for(let L=2;C in H;L++)C=`${V}_${L}`;return C}var e5=(V,H)=>({type:R1(V).type,enabled:V.enabled!==!1,links:H,config:V});var $5=(V,H)=>({...V,layout:{...V.layout,...H}});function f1(V,H,C,L){let e=h1(V);if(!e)return V;let r=C==="x"?0:1,M=L(...H.map(o=>e[o][r])),t=H.map(o=>{let[a,n]=e[o];return[o,C==="x"?[M,n]:[a,M]]});return $5(V,Object.fromEntries(t))}var l7={label:"align_bottom",icon:p3,shortcuts:["ctrl+shift+arrowdown"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(f1(H,C,"y",Math.max))};var s7={label:"align_left",icon:n3,shortcuts:["ctrl+shift+arrowleft"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(f1(H,C,"x",Math.min))};var x7={label:"align_right",icon:d3,shortcuts:["ctrl+shift+arrowright"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(f1(H,C,"x",Math.max))};var v7={label:"align_top",icon:m3,shortcuts:["ctrl+shift+arrowup"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(f1(H,C,"y",Math.min))};var Z7={label:"arrange",icon:w3,hidden:({narrow:V})=>V,enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:V=>V.arrange()};var Y1={x:340,y:160};function g9(V,H){let{type:C,nameOf:L}=R1(V),e=V.alias??V[C],M=(typeof e=="string"&&e?e:L?.(V)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);return L5(M||C,H)}function O9(V,H){let C=Object.values(h1(V)??{}),L=H&&h1(V)?.[H],[e,r]=L?[L[0]+Y1.x,L[1]]:[Math.min(0,...C.map(t=>t[0])),Math.max(-Y1.y,...C.map(t=>t[1]))+Y1.y],M=r;for(;C.some(t=>Math.abs(t[0]-e)<240&&Math.abs(t[1]-M)<100);)M+=Y1.y;return[e,M]}function u7(V,H,C){let L=g9(H,V.nodes),e=e5(R1(H).clean?.(H)??H,{}),r={...V.nodes,[L]:e},M=C===void 0?void 0:V.nodes[C],t;if(C!==void 0&&M&&!w(e).starts){t=C;let n=c1(M).slice(0,w(M).twoSided?2:1).find(i=>!M.links[i]?.length);n&&(r[C]={...M,links:{...M.links,[n]:[L]}})}let o=V.layout&&{...V.layout,[L]:O9(V,t)};return{flow:{...V,nodes:r,layout:o},id:L}}var y9=40;function X1(V,H){let C={};for(let e of H){let r=V.nodes[e],M=Object.entries(r.links).map(([t,o])=>[t,o.filter(a=>H.includes(a))]);C[e]={...r,links:Object.fromEntries(M)}}let L=h1(V);return{nodes:C,places:L&&Object.fromEntries(H.map(e=>[e,L[e]]))}}function r5(V,H){let C={...V.nodes},L=new Map;for(let r of Object.keys(H.nodes)){let M=r in C?L5(r.replace(/_\d+$/,""),C):r;L.set(r,M),C[M]=H.nodes[r]}for(let[r,M]of L){let t=Object.entries(H.nodes[r].links).map(([o,a])=>[o,a.map(n=>L.get(n))]);C[M]={...H.nodes[r],links:Object.fromEntries(t)}}let e=V.layout&&{...V.layout,...w9(V,H,L)};return{flow:{...V,nodes:C,layout:e},ids:[...L.values()]}}function w9(V,H,C){let L=new Set(Object.values(h1(V)??{}).map(String)),e=Object.keys(H.nodes).map((t,o)=>[t,H.places?.[t]??[0,o*Y1.y]]),r=0,M=([t,o])=>[t+r,o+r];for(;e.some(([,t])=>L.has(String(M(t))));)r+=y9;return Object.fromEntries(e.map(([t,o])=>[C.get(t),M(o)]))}var D5,g1={get part(){return D5},set part(V){D5=V},get size(){return Object.keys(D5?.nodes??{}).length}};var c7={label:"copy",icon:S3,shortcuts:["ctrl+c"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){g1.part=X1(H,C),V.set({})}};function N5(V,H){return Object.fromEntries(Object.entries(V).map(([C,L])=>{if(!Object.values(L.links).some(r=>r.some(M=>H.includes(M))))return[C,L];let e=Object.entries(L.links).map(([r,M])=>[r,M.filter(t=>!H.includes(t))]);return[C,{...L,links:Object.fromEntries(e)}]}))}var S7=(V,H)=>Object.entries(V.nodes).some(([C,L])=>Object.values(L.links).some(e=>H.includes(C)?e.length>0:e.some(r=>H.includes(r))));function h7(V,H){let C=N5(V.nodes,H);for(let L of H)C[L]={...C[L],links:{}};return{...V,nodes:C}}function O1(V,H){let C=L=>Object.fromEntries(Object.entries(L).filter(([e])=>!H.includes(e)));return{...V,nodes:N5(C(V.nodes),H),layout:V.layout&&C(V.layout)}}var f7={label:"cut",icon:h3,shortcuts:["ctrl+x"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){g1.part=X1(H,C),V.change(O1(H,C))}};var g7={label:"disconnect_nodes",icon:_3,shortcuts:["ctrl+shift+d"],enabled:({draft:V,selected:H})=>S7(V,H),run:({session:V,draft:H,selected:C})=>V.change(h7(H,C))};var O7={label:"duplicate",icon:f3,shortcuts:["ctrl+d"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C,select:L}){let{flow:e,ids:r}=r5(H,X1(H,C));V.change(e),L(r)}};var y7={label:"paste",icon:g3,shortcuts:["ctrl+v"],count:()=>g1.size,enabled:()=>g1.size>0,run({session:V,draft:H,select:C}){let{flow:L,ids:e}=r5(H,g1.part);V.change(L),C(e)}};var w7={label:"redo",icon:D3,shortcuts:["ctrl+shift+z","ctrl+y"],enabled:({session:V})=>V.canRedo,run:({session:V})=>V.redo()};var b7={label:"remove_node",icon:I1,shortcuts:["delete","backspace"],danger:!0,enabled:({selected:V})=>V.length>0,run:({session:V,draft:H,selected:C})=>V.change(O1(H,C))};var k7={label:"run_nodes",icon:z1,shortcuts:["ctrl+enter"],enabled:({draft:V,selected:H})=>H.length>0&&H.every(C=>w(V.nodes[C]).runs),async run({hass:V,session:H,draft:C,selected:L,notify:e,text:r}){let M=L.map(o=>{let{enabled:a,...n}=C.nodes[o].config;return n}),t=L.map(o=>D(o,C.nodes[o])).join(", ");H.set({error:void 0});try{await V.callWS({type:"execute_script",sequence:M}),e(r("run_nodes_done",{name:t}))}catch(o){R("the nodes failed",o),H.set({error:r("run_nodes_failed",{name:t,error:B(o,V)})})}}};var P7={label:"select_all",icon:I3,shortcuts:["ctrl+a"],enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:({draft:V,select:H})=>H(Object.keys(V.nodes))};function M5(V,H,C){let L=e5(C,{});for(let e of c1(L)){let r=V.nodes[H].links[e];r&&(L.links[e]=r)}return{...V,nodes:{...V.nodes,[H]:L}}}function _7({draft:V,selected:H}){let C=H.filter(L=>V.nodes[L].enabled).length;return C===H.length?"on":C?"both":"off"}var B7={label:V=>({on:"disable",off:"enable",both:"toggle"})[_7(V)],icon:V=>({on:x3,off:v3,both:Q3})[_7(V)],shortcuts:["ctrl+e"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){let L=H;for(let e of C){let{enabled:r,...M}=L.nodes[e].config;L=M5(L,e,L.nodes[e].enabled?{...M,enabled:!1}:M)}V.change(L)}};var T7={label:"undo",icon:K3,shortcuts:["ctrl+z"],enabled:({session:V})=>V.canUndo,run:({session:V})=>V.undo()};var R7=[[T7,w7],[k7],[P7],[O7,c7,f7,y7],[g7,B7],[s7,x7,v7,l7,Z7],[b7]];var F7=["trigger","condition","action"],b9=60,k9=V=>new Promise(H=>{setTimeout(H,V)}),L1=class extends h{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}async _prepare(){for(let C=0;C<b9&&this.isConnected;C++){let L=this._selector?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(!this.config&&L)return;if(L?.shadowRoot?.querySelector(`ha-automation-${this.kind}-row`)){let e=document.createElement("style");e.textContent=".buttons { display: none !important; }",L.shadowRoot.append(e),L.expandAll?.();return}await k9(50)}this._missing=!customElements.get("ha-selector")}_changed(C){C.stopPropagation();let L=C.detail.value??[];this.dispatchEvent(new CustomEvent("configs",{detail:L}))}render(){return this._missing?this.config?d`<p>${v(this.hass.language,"edit_no_settings")}</p>`:s:d`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${this._changed}
      ></ha-selector>
    `}};L1.styles=y`
    :host {
      display: block;
    }
  `,m([l({attribute:!1})],L1.prototype,"hass",2),m([l()],L1.prototype,"kind",2),m([l({attribute:!1})],L1.prototype,"config",2),m([l({type:Boolean})],L1.prototype,"narrow",2),m([f()],L1.prototype,"_missing",2),m([V1("ha-selector")],L1.prototype,"_selector",2),L1=m([O("flow-settings")],L1);function t5(V,H,C){let{session:L,select:e,text:r}=V;for(let M of H){let t=R1(M).refuses?.(M);if(L.set({error:t&&r("edit_tree",{name:t})}),t)return;let{flow:o,id:a}=u7(L.draft,M,C);L.change(o),C=a,e([a])}}function E7(V,H,C){let{session:L}=V,[e,...r]=C;if(!e){L.change(O1(L.draft,[H]));return}L.change(M5(L.draft,H,e),`settings ${H}`),r.length&&t5(V,r,H)}var $7={render(V){let{hass:H,narrow:C,selected:L,text:e}=V,r=L.length===1?L[0]:void 0,M=t=>t5(V,t.detail,r);return d`
      <section class="card add">
        <h2>${e("add_node")}</h2>
        <div class="kinds">
          ${F7.map(t=>d`
              <flow-settings
                .hass=${H}
                .kind=${t}
                .narrow=${C}
                @configs=${M}
              ></flow-settings>
            `)}
        </div>
        <div class="start">
          ${K2.map(({add:t,icon:o})=>t?d`
              <button class="plain" @click=${()=>t5(V,[t.config],r)}>
                ${S(o)} ${e(t.label)}
              </button>
            `:s)}
        </div>
      </section>
    `}};var D7={shows:({session:V,running:H})=>V.rebuilt&&H,render:({text:V})=>d`<section class="card" role="status">${V("edit_busy")}</section>`};function o5(V,{from:H,port:C,to:L},e){let r=V.nodes[H],M=(r.links[C]??[]).filter(o=>o!==L),t={...r.links,[C]:e?[...M,L]:M};return{...V,nodes:{...V.nodes,[H]:{...r,links:t}}}}var N7={node:!0,shows:({selected:V})=>V.length===1,render(V){let{draft:H,session:C,selected:L,text:e}=V,r=L[0],M=H.nodes[r],t=c1(M).flatMap(a=>(M.links[a]??[]).map(n=>({from:r,port:a,to:n}))),o=()=>C.change(O1(H,[r]));return d`
      <section class="card">
        <h2>${D(r,M)}</h2>
        <h3>${e("connections")}</h3>
        ${t.length?t.map(a=>P9(V,a)):d`<p class="hint">${e("connections_none")}</p>`}
        <button class="plain remove" @click=${o}>
          ${S(I1)} ${e("remove_node")}
        </button>
      </section>
    `}};function P9({draft:V,session:H,text:C},L){let e=D(L.to,V.nodes[L.to]),r=C("disconnect",{name:e}),M=()=>H.change(o5(V,L,!1));return d`
    <div class="connection">
      <span class="hint"
        >${C(v2(V.nodes[L.from],L.port))}</span
      >
      <span>${e}</span>
      <button
        class="round"
        title=${r}
        aria-label=${r}
        @click=${M}
      >
        ${S(j)}
      </button>
    </div>
  `}var W7=({session:V,flow:H,text:C})=>V.outdated(H)?C("edit_changed"):V.error,I7={shows:V=>!!W7(V),render:V=>d`<section class="card error" role="alert">
      ${W7(V)}
    </section>`};var z7={render:({narrow:V,text:H})=>d`
    <section class="card">
      <p class="hint">${H(V?"edit_help_phone":"edit_help")}</p>
    </section>
  `};var U7={shows:({session:V})=>V.leaving,render:({session:V,leave:H,text:C})=>{let L=()=>V.set({leaving:!1});return d`
      <section class="card" role="alert">
        <p>${C("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${H}>${C("edit_discard")}</button>
          <button class="main" @click=${L}>${C("edit_continue")}</button>
        </div>
      </section>
    `}};var G7={name:"alias",required:!0,selector:()=>({text:{}})};var Q7={name:"description",selector:()=>({text:{multiline:!0}})};var J1=(V,H,C)=>({select:{mode:"dropdown",options:C.map(L=>({value:L,label:V(`${H}_${L}`)}))}}),i5=V=>({number:{min:1,max:V,mode:"box"}});var K7={name:"initial_state",usual:"last",more:!0,selector:V=>J1(V,"initial_state",["last","on","off"]),read:V=>V?"on":"off",write:V=>V==="on"};var _9=["silent","debug","info","warning","error","critical"],j7={name:"max_exceeded",usual:"warning",more:!0,selector:V=>J1(V,"max_exceeded",_9),read:V=>String(V).toLowerCase()};var q7={name:"max_steps",usual:1e3,more:!0,selector:()=>i5(1e5)};var Y7={name:"max",usual:10,shows:V=>V.mode==="queued"||V.mode==="parallel",selector:()=>i5(100)};var X7={name:"mode",usual:"single",selector:V=>J1(V,"mode",["single","restart","queued","parallel"])};var J7={name:"trigger_variables",more:!0,selector:()=>({object:{}})};var a5=[G7,Q7,X7,Y7,K7,j7,q7,J7];var B9=new Map(a5.map(V=>[V.name,V]));function W5(V){let H={...V};for(let{name:C,usual:L,read:e}of a5)C in H?H[C]=e?e(H[C]):H[C]:L!==void 0&&(H[C]=L);return H}function C4(V,H){let C=W5(V),L={...V};for(let e of new Set([...Object.keys(C),...Object.keys(H)])){let r=H[e];if(r===C[e])continue;let{usual:M,write:t}=B9.get(e)??{};r==null||r===""||r===M?delete L[e]:L[e]=t?t(r):r}return L}function H4(V,H){let C=a5.filter(e=>e.shows?.(V)??!0),L=({name:e,required:r,selector:M})=>({name:e,selector:M(H),...r&&{required:r}});return[...C.filter(({more:e})=>!e).map(L),{name:"",type:"expandable",flatten:!0,title:H("property_more"),schema:C.filter(({more:e})=>e).map(L)}]}var V4=(V,H)=>V?H(`property_${V}`):"";var C2=class extends h{constructor(){super(...arguments);this.properties={};this._say=C=>v(this.hass.language,C);this._label=({name:C})=>V4(C,this._say)}_changed(C){C.stopPropagation();let L=C4(this.properties,C.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:L}))}render(){let C=W5(this.properties);return d`
      <ha-form
        .hass=${this.hass}
        .data=${C}
        .schema=${H4(C,this._say)}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>
    `}};m([l({attribute:!1})],C2.prototype,"hass",2),m([l({attribute:!1})],C2.prototype,"properties",2),C2=m([O("flow-properties")],C2);var L4={shows:({selected:V})=>!V.length,render(V){let{hass:H,draft:C,session:L,text:e}=V,r=({detail:M})=>{let t=String(M.alias??C.flow_id);L.change({...C,alias:t,properties:M},"properties")};return d`
      <section class="card properties">
        <h2>${e("properties")}</h2>
        <flow-properties
          .hass=${H}
          .properties=${C.properties}
          @properties=${r}
        ></flow-properties>
        ${L.deleting?R9(V):C.flow_id?T9(V):s}
      </section>
    `}},T9=({session:V,text:H})=>{let C=()=>V.set({deleting:!0});return d`
    <button class="plain remove" ?disabled=${V.saving} @click=${C}>
      ${S(I1)} ${H("delete_flow")}
    </button>
  `},R9=({flow:V,session:H,remove:C,text:L})=>{let e=()=>H.set({deleting:!1});return d`
    <div role="alert">
      <p>${L("delete_sure",{name:V.alias})}</p>
      <div class="start">
        <button class="plain" @click=${e}>${L("cancel")}</button>
        <button class="plain remove" @click=${C}>
          ${L("delete_yes")}
        </button>
      </div>
    </div>
  `};var e4=G1(class extends x1{constructor(){super(...arguments),this.key=s}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(z2(V),this.key=H),C}});var y1=class extends h{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:L,...e}=this.config;return C?{alias:C,...e}:e}}}render(){return[this._name,...this.fields].map(({label:C,selector:L,value:e,change:r})=>{let M=t=>{t.stopPropagation();let o=[r(t.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:o}))};return d`
          <ha-selector
            .hass=${this.hass}
            .label=${v(this.hass.language,C)}
            .selector=${L}
            .value=${e}
            .required=${!1}
            @value-changed=${M}
          ></ha-selector>
        `})}};y1.styles=y`
    :host {
      display: block;
    }
  `,m([l({attribute:!1})],y1.prototype,"hass",2),m([l({attribute:!1})],y1.prototype,"config",2),m([l({attribute:!1})],y1.prototype,"fields",2),y1=m([O("flow-fields")],y1);var r4={node:!0,shows:({selected:V})=>V.length===1,render(V){let H=V.selected[0];return e4(H,F9(V,H))}};function F9(V,H){let{hass:C,narrow:L,draft:e}=V,r=e.nodes[H],{editor:M}=w(r),t=o=>E7(V,H,o.detail);return typeof M=="function"?d`
      <section class="card">
        <flow-fields
          .hass=${C}
          .config=${r.config}
          .fields=${M(r.config)}
          @configs=${t}
        ></flow-fields>
      </section>
    `:d`
    <flow-settings
      .hass=${C}
      .kind=${M}
      .config=${r.config}
      .narrow=${L}
      @configs=${t}
    ></flow-settings>
  `}var M4={shows:({selected:V})=>V.length>1,render:({selected:V,text:H})=>d`
    <section class="card">
      <h2>${H("selected",{count:V.length})}</h2>
      <p class="hint">${H("selected_help")}</p>
    </section>
  `};var t4=[U7,I7,D7,r4,N7,M4,L4,$7,z7];var A5=class{constructor(H){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.undone=[];this.version="";this.saved=!1;this.changed=H}get canUndo(){return this.history.length>0}get canRedo(){return this.undone.length>0}get rebuilt(){let[H,C]=[this.draft,this.original];return H?.nodes!==C?.nodes||H?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(H){return!this.saving&&H.nodes!==this.shown}create(H,C,L){this.shown=H.nodes,this.original=this.draft={...H,alias:C,layout:L,properties:{alias:C}},this.changed()}async open(H,C,L,e){try{let{flow_id:r}=C,M=await H.callWS({type:"flow/config",flow_id:r});if(e().nodes!==C.nodes){R("not editing, the flow changed in the meantime");return}let t=Object.fromEntries(Object.entries(C.nodes).map(([a,n])=>[a,{...n,config:M.nodes[a]}]));this.version=M.version,this.shown=C.nodes;let{properties:o}=M;this.original=this.draft={...C,nodes:t,layout:L,properties:o}}catch(r){R("cannot edit",r),this.error=B(r,H)}this.changed()}close(H=!1){H&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.undone=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(H,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft],R(C??"change",Object.keys(H.nodes))),this.undone=[],this.subject=C,this.error=void 0,this.draft=H,this.changed()}place(H){this.draft&&(this.draft={...this.draft,layout:H}),this.changed()}undo(){this._swap(this.history,this.undone)}redo(){this._swap(this.undone,this.history)}_swap(H,C){let L=H.pop();L&&(C.push(this.draft),this.draft=L,this.subject=this.error=void 0,this.changed())}set(H){Object.assign(this,H),this.changed()}async save(H,C){let L=this.draft;if(L.flow_id&&!this.dirty){R("nothing to save"),this.close();return}if(!Object.values(L.nodes).some(t=>w(t).starts)){this.set({error:v(H.language,"new_flow_help")});return}let{flow_id:e,properties:r}=L,M={nodes:this._changedNodes(),properties:r,...C&&{layout:C}};return this.leaving=!1,this._send(H,"edit_failed",async()=>{if(!e)return(await H.callWS({type:"flow/create",...M})).flow_id;await H.callWS({type:"flow/save",flow_id:e,version:this.version,...M}),this.saved=!0})}async remove(H){let{flow_id:C}=this.draft;return this.deleting=!1,await this._send(H,"delete_failed",async()=>(await H.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}_changedNodes(){let H=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:L,config:e}])=>[C,e===H[C]?.config?{links:L}:{links:L,settings:e}]))}async _send(H,C,L){this.saving=!0,this.error=void 0,this.changed();try{return await L()}catch(e){R(C,e),this.saving=!1,this.error=v(H.language,C,{error:B(e,H)}),this.changed();return}}};function H2(V,{entity_id:H,alias:C}){let L=V.states[H]?.state,e=r=>{let{checked:M}=r.target,t=M?"turn_on":"turn_off";V.callService("flow",t,{},{entity_id:H})};return d`
    <label class="switch">
      <input
        type="checkbox"
        role="switch"
        .checked=${L==="on"}
        aria-checked=${L==="on"?"true":"false"}
        ?disabled=${L!=="on"&&L!=="off"}
        aria-label=${v(V.language,"switch",{name:C})}
        @change=${e}
      />
      <span class="track"></span>
    </label>
  `}function P(V,H=!1){history[H?"replaceState":"pushState"](null,"",V),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:H}}))}function o4(V,H){V.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))}var V2=class{constructor(H){this.yes=!1;this._resize=new ResizeObserver(()=>{let H=this._host.getBoundingClientRect().width>=1040;H!==this.yes&&(this.yes=H,this._host.requestUpdate())});this._host=H,H.addController(this)}hostConnected(){this._resize.observe(this._host)}hostDisconnected(){this._resize.disconnect()}};var i4={label:"edit",icon:E3,run:V=>V.edit()};var a4={label:"add_other",icon:W2,run:V=>V.together()};var A4=[[a4,i4]];function L2(V,H=""){if(Array.isArray(V))return V.length?V.map(C=>{let L=L2(C,`${H}  `);return`${H}- ${L.trimStart()}`}).join(`
`):"[]";if($(V)){let C=Object.entries(V);return C.length?C.map(([L,e])=>Array.isArray(e)&&e.length||$(e)&&Object.keys(e).length?`${H}${L}:
${L2(e,`${H}  `)}`:`${H}${L}: ${L2(e)}`.trimEnd()).join(`
`):"{}"}return V==null?"":typeof V=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(V)?JSON.stringify(V):V:String(V)}var l1=class extends h{constructor(){super(...arguments);this.nodeId=""}_text(C,L={}){return v(this.hass.language,C,L)}render(){let{nodeId:C,node:L,run:e}=this,r=e?.steps.filter(o=>o.node===C)??[],M=e?.visits[C]??0,t=Object.fromEntries(Object.entries(r.at(-1)?.details??{}).map(([o,a])=>[o||C,a]));return d`
      <section class="card">
        <h2>${D(C,L)}</h2>
        <p class="hint">
          ${this._text(w(L).label)}${L.enabled?"":` \xB7 ${this._text("disabled")}`}
          ${Z2(this.hass,L)?d`· ${Z2(this.hass,L)}`:s}
        </p>
        ${e?d`<p class="happened">${j2(this.hass,C,L,e)}</p>`:s}
        ${M>1?d`
                <p class="hint">
                  ${this._text("times",{count:M})}.
                  ${this._text("last_visits")}:
                </p>
                <ul>
                  ${r.slice(-5).reverse().map(o=>d`
                        <li>
                          ${K(this.hass,o.started)} ·
                          ${w5(this.hass,L,o)}
                        </li>
                      `)}
                </ul>
              `:s}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${L2({[C]:L.config})}</pre>
          ${Object.keys(t).length?d`<h3>${this._text("measured")}</h3>
                  <pre>${L2(t)}</pre>`:s}
        </details>
      </section>
    `}};l1.styles=[k,v1,Z1],m([l({attribute:!1})],l1.prototype,"hass",2),m([l({attribute:!1})],l1.prototype,"node",2),m([l({attribute:!1})],l1.prototype,"run",2),m([l({attribute:!1})],l1.prototype,"nodeId",2),l1=m([O("flow-details")],l1);var n4={node:!0,shows:({node:V})=>V!==void 0,render:({hass:V,flow:H,runs:C,node:L})=>d`
    <flow-details
      .hass=${V}
      .nodeId=${L}
      .node=${H.nodes[L]}
      .run=${C.chosen}
    >
    </flow-details>
  `};var d4={shows:V=>!!V.error,render:V=>d`<section class="card error" role="alert">${V.error}</section>`};var e1=class extends h{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,L={}){return v(this.hass.language,C,L)}_tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>w(this.flow.nodes[C]).starts)}_startChosen(C){this._start=C.target.value}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,L=this.hass.states[C.entity_id]?.state,e=this._starts;return d`
      <section class="card">
        <div class="start">
          ${e.length>1?d`
                  <select
                    aria-label=${this._text("start_from")}
                    @change=${this._startChosen}
                  >
                    ${e.map(r=>d`
                        <option value=${r} ?selected=${r===this._start}>
                          ${D(r,C.nodes[r])}
                        </option>
                      `)}
                  </select>
                `:s}
          <button
            class="main"
            ?disabled=${L==="unavailable"}
            @click=${this._go}
          >
            ${S(z1)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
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
          >${S(Q1[C.outcome])}</span
        >
        <span class="when">${K(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${y5(this.hass,C)?d`· ${y5(this.hass,C)}`:s}
        </span>
        ${C.error?d`<span class="error">${B(C.error,this.hass)}</span>`:s}
      </button>
    `}};e1.styles=[k,v1,Z1],m([l({attribute:!1})],e1.prototype,"hass",2),m([l({attribute:!1})],e1.prototype,"flow",2),m([l({attribute:!1})],e1.prototype,"runs",2),m([l({attribute:!1})],e1.prototype,"chosen",2),m([l({type:Boolean})],e1.prototype,"picked",2),m([f()],e1.prototype,"_start",2),e1=m([O("flow-runs")],e1);var p4={render:V=>{let H=L=>V.runs.choose(L.detail),C=()=>V.runs.chooseLatest();return d`
      <flow-runs
        .hass=${V.hass}
        .flow=${V.flow}
        .runs=${V.runs.all}
        .chosen=${V.runs.chosen}
        .picked=${V.node!==void 0}
        @run-chosen=${H}
        @started=${C}
      ></flow-runs>
    `}};var m4=[d4,n4,p4];var E9=1e3,n5=class{constructor(H){this.all=[];this.choice="latest";this.flowId="";this.changed=H}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(H=>H.run_id===this.choice)}get running(){return this.all.some(H=>!H.finished)}choose(H){let C=H===this.all[0];this.choice=H===this.chosen?"none":C?"latest":H.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(H){this.flowId=H,this.all=[],this.chooseLatest()}start(H){this.hass=H,this.unsubscribe=H.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this._soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(H=>H()).catch(()=>{}),this.unsubscribe=void 0}async load(H=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let L=await H.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=L,this.changed()}catch(L){R(`no runs of "${C}"`,L);return}this.unsubscribe&&this.running&&this._soon(E9)}}_soon(H=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},H)}};var a1={new:"-/new",import:"-/import",together:"-/together"},e2=(V,H)=>[V,a1.together,...H.map(encodeURIComponent)].join("/");function d5(V){let H=`/${a1.together}`;if(V!==H&&!V.startsWith(`${H}/`))return;let C=V.slice(H.length).split("/").filter(Boolean);return[...new Set(C.map(decodeURIComponent))]}var $9=E5(t4),D9=E5(m4),q=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._selected=[];this._changes=0;this._session=new A5(()=>this._changes++);this._runs=new n5(()=>this._changes++);this._roomy=new V2(this);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,L={}){return v(this.hass.language,C,L)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let L=C.get("hass"),e=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(r=>r.config.entity_id??[])];return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||L.locale!==this.hass.locale||e.some(r=>L.states[r]!==this.hass.states[r])}willUpdate(C){let L=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._selected=[],L.close(),this.flow.flow_id||L.create(this.flow,this._text("new_flow"),this.narrow?null:{})),L.close(!0),this._runs.load(this.hass));let{nodes:e}=L.draft??this.flow,r=this._selected.filter(M=>e[M]);this._selected=L.draft?r:r.slice(0,1)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():P(this.base)}async _save(){let C=this.narrow?this._session.draft.layout:this._canvas.places,L=await this._session.save(this.hass,C);L&&P(`${this.base}/${encodeURIComponent(L)}`,!0)}async _delete(){await this._session.remove(this.hass)&&P(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _select(C){this._selected=C,await this.updateComplete,await this._canvas.updateComplete;let L=this._selected.at(-1);L&&this._canvas.show(L)}_link(C,L){this._session.change(o5(this._session.draft,C,L))}_editContext(C){return{hass:this.hass,session:this._session,draft:C,flow:this.flow,running:this._runs.running,narrow:this.narrow,selected:this._selected,select:L=>{this._select(L)},arrange:()=>{this._arrange()},leave:()=>this._leave(),remove:()=>{this._delete()},notify:L=>o4(this,L),text:(L,e)=>this._text(L,e)}}get _viewContext(){return{hass:this.hass,flow:this.flow,runs:this._runs,node:this._selected[0],error:this._session.error,edit:()=>this._edit(),together:()=>P(e2(this.base,[this.flow.flow_id]))}}_nodeSelected(C){this._selected=C.detail}_nodesMoved({detail:C}){let{draft:L}=this._session;this._session.change($5(L,C),`move ${Object.keys(C)}`)}_connected(C){this._link(C.detail,!0)}_disconnected(C){this._link(C.detail,!1)}_back(){P(this.base)}_cards(C,L){let e=this._roomy.yes?"others":"all",r=L==="node"?"node":e;return C?d`
          <flow-cards
            .cards=${$9[r]}
            .context=${C}
            .narrow=${this.narrow}
          ></flow-cards>
        `:d`
          <flow-cards
            .cards=${D9[r]}
            .context=${this._viewContext}
          ></flow-cards>
        `}render(){let{draft:C}=this._session,L=C&&this._editContext(C),e=this._roomy.yes&&this._selected.length===1;return d`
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
            .beside=${e}
            @node-selected=${this._nodeSelected}
            @nodes-moved=${this._nodesMoved}
            @connected=${this._connected}
            @disconnected=${this._disconnected}
            >${e?this._cards(L,"node"):s}</flow-canvas
          >
          ${L?d`
                  <div class="toolbar card">
                    <flow-actions
                      .language=${this.hass.language}
                      .groups=${R7}
                      .context=${L}
                      .disabled=${this._session.saving}
                    ></flow-actions>
                  </div>
                `:s}
        </div>
        <aside class=${C&&!this._roomy.yes?"wide":""}>
          ${this._cards(L,"aside")}
        </aside>
      </main>
    `}_editHeader(C){let{saving:L}=this._session;return d`
      <button
        class="round"
        title=${this._text("cancel")}
        aria-label=${this._text("cancel")}
        ?disabled=${L}
        @click=${this._cancel}
      >
        ${S(j)}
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
        ${S(W1)}
      </button>
      <h1>${C.alias}</h1>
      <flow-actions
        .language=${this.hass.language}
        .groups=${A4}
        .context=${this._viewContext}
      ></flow-actions>
      ${H2(this.hass,C)}
    `}};q.styles=[k,v1,y`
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
    `],m([l({attribute:!1})],q.prototype,"hass",2),m([l({attribute:!1})],q.prototype,"flow",2),m([l()],q.prototype,"base",2),m([l({type:Boolean,reflect:!0})],q.prototype,"narrow",2),m([f()],q.prototype,"_selected",2),m([f()],q.prototype,"_changes",2),m([V1("flow-canvas")],q.prototype,"_canvas",2),q=m([O("flow-view")],q);var N9={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},l4=V=>V===`/${a1.new}`,s4={shows:({path:V,flow:H})=>l4(V)||!!H,render:({hass:V,base:H,narrow:C,path:L,flow:e})=>d`
    <flow-view
      .hass=${V}
      .flow=${l4(L)?N9:e}
      .base=${H}
      .narrow=${C}
    ></flow-view>
  `};var z=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,L={}){return v(this.hass.language,C,L)}shouldUpdate(C){return C.size===1&&C.has("hass")&&this.hasUpdated?C.get("hass").localize!==this.hass.localize:!0}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){R("no automations",C),this._error=B(C,this.hass)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let L=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let e={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:L.nodes,layout:null,last_run:null};this._preview={flow:e,yaml:L.yaml}}catch(L){R("cannot convert",L),this._chosen===C&&(this._error=B(L,this.hass))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});P(`${this.base}/${encodeURIComponent(C)}`)}catch(C){R("cannot add the flow",C),this._error=B(C,this.hass)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):P(this.base)}render(){return d`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${S(W1)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,L=this._search.trim().toLowerCase(),e=C?.filter(r=>r.name.toLowerCase().includes(L));return d`
      <main class="list">
        ${this._error?d`<p class="error" role="alert">
                ${this._text("convert_failed",{error:this._error})}
              </p>`:s}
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
                `:d`<p>${this._text("convert_none")}</p>`:d`<p>${this._error?s:this._text("loading")}</p>`}
      </main>
    `}_searched(C){this._search=C.target.value}_row(C){let L=()=>this._choose(C);return d`
      <button class="row" ?disabled=${!!C.problem} @click=${L}>
        <span>${C.name}</span>
        ${C.problem?d`<small
                >${this._text("convert_cannot",{error:B(C.problem,this.hass)})}</small
              >`:s}
      </button>
    `}_renderChosen(){let C=this._preview;return d`
      ${C?d`
              <flow-canvas
                .hass=${this.hass}
                .flow=${C.flow}
                .narrow=${this.narrow}
              ></flow-canvas>
            `:d`<div class="space">
              ${this._error?s:this._text("loading")}
            </div>`}
      <footer>
        ${this._error?d`<p class="error" role="alert">
                ${this._text("convert_failed",{error:this._error})}
              </p>`:s}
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
              `:s}
      </footer>
    `}};z.styles=[k,y`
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
    `],m([l({attribute:!1})],z.prototype,"hass",2),m([l()],z.prototype,"base",2),m([l({type:Boolean,reflect:!0})],z.prototype,"narrow",2),m([f()],z.prototype,"_automations",2),m([f()],z.prototype,"_search",2),m([f()],z.prototype,"_chosen",2),m([f()],z.prototype,"_preview",2),m([f()],z.prototype,"_error",2),m([f()],z.prototype,"_busy",2),z=m([O("flow-import")],z);var x4={shows:({path:V})=>V===`/${a1.import}`,render:({hass:V,base:H,narrow:C})=>d`<flow-import
      .hass=${V}
      .base=${H}
      .narrow=${C}
    ></flow-import>`};var v4={label:"convert",icon:P3,run:({base:V})=>P(`${V}/${a1.import}`)};var Z4={label:"new_flow",icon:U1,run:({base:V})=>P(`${V}/${a1.new}`)};var u4={label:"open_together",icon:W2,count:({ticked:V})=>V.length,run:({base:V,ticked:H})=>P(e2(V,H))};var c4={label:"reload",icon:N3,run:({hass:V})=>{V.callService("flow","reload")}};var S4=[[u4],[Z4,v4,c4]];var U=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1;this.ticked=[]}_text(C,L={}){return v(this.hass.language,C,L)}_menu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){return d`
      <header>
        <button class="round menu" aria-label="Menu" @click=${this._menu}>
          ${S(R3)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions
          .language=${this.hass.language}
          .groups=${S4}
          .context=${this}
        >
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return d`<p class="message">
        ${this._text("load_failed",{error:this.error})}
      </p>`;if(!this.data||this.searching)return d`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:L}=this.data;return d`
      ${this.gone?d`<p class="message">${this._text("gone")}</p>`:s}
      ${L.map(e=>d`
          <div class="card problem" role="alert">
            <span class="outcome-error">${S(D2)}</span>
            <div>
              <strong>${this._text("problem",{name:e.name})}</strong>
              <div>${B(e.error,this.hass)}</div>
            </div>
          </div>
        `)}
      ${C.length?d`<div class="card list">
              ${C.map(e=>this._row(e))}
            </div>`:d`
              <div class="empty">
                ${S(f5)}
                <h2>${this._text("no_flows")}</h2>
                <p>${this._text("no_flows_help")}</p>
              </div>
            `}
    `}_row(C){let L=`${this.base}/${encodeURIComponent(C.flow_id)}`,e=this.hass.states[C.entity_id]?.state,r=C.last_run,M=a=>{a.ctrlKey||a.metaKey||a.shiftKey||(a.preventDefault(),P(L))},t=a=>{let n=this.ticked.filter(A=>A!==C.flow_id),{checked:i}=a.target;this.ticked=i?[...n,C.flow_id]:n},o=this._text("tick",{name:C.alias});return d`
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
            ${S(r?Q1[r.outcome]:f5)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${e==="unavailable"?`${this._text("unavailable")} \xB7 `:s}
              ${r?`${this._text(`run_${r.outcome}`)} \xB7 ${K(this.hass,r.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${S(Z3)}
        </a>
        ${H2(this.hass,C)}
      </div>
    `}};U.styles=[k,y`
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
    `],m([l({attribute:!1})],U.prototype,"hass",2),m([l({attribute:!1})],U.prototype,"data",2),m([l()],U.prototype,"error",2),m([l()],U.prototype,"base",2),m([l({type:Boolean,reflect:!0})],U.prototype,"narrow",2),m([l({type:Boolean})],U.prototype,"searching",2),m([l({type:Boolean})],U.prototype,"gone",2),m([f()],U.prototype,"ticked",2),U=m([O("flow-list")],U);var h4={shows:()=>!0,render:({hass:V,data:H,error:C,base:L,narrow:e,searching:r,gone:M})=>d`
    <flow-list
      .hass=${V}
      .data=${H}
      .error=${C}
      .base=${L}
      .narrow=${e}
      .searching=${r}
      .gone=${M}
    ></flow-list>
  `};var W9=60,I5=24,I9=40,z9=360,f4=(V,H)=>`${V}/${H}`;function g4(V){let H=V.lastIndexOf("/");return{flow:V.slice(0,H),node:V.slice(H+1)}}function z5(V){let H={};for(let C of V)for(let[L,e]of Object.entries(C.nodes)){let r={...e.config,alias:D(L,e)};H[f4(C.flow_id,L)]={...e,config:r}}return{flow_id:V.map(C=>C.flow_id).join(" "),entity_id:"",alias:"",description:null,mode:"",nodes:H,layout:null,last_run:null}}function O4(V,H,C){let L={width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}},e=[];for(let{flow_id:r,nodes:M,layout:t}of V){let o=e.length?L.height+I9:0,a={x:I5,y:o+W9},n=f2(M,H,C,t,a),i=A=>f4(r,A);for(let[A,p]of n.nodes)L.nodes.set(i(A),p);for(let A of n.links)L.links.push({...A,from:i(A.from),to:i(A.to)});for(let A of n.exits)L.exits.push({...A,from:i(A.from)});L.width=Math.max(L.width,n.width+I5,z9),L.height=n.height+I5,e.push({id:r,x:0,y:o,width:0,height:L.height-o})}return L.frames=e.map(r=>({...r,width:L.width})),L}function y4(V,H,C,L){let e=H.alias,r=(M,t,o)=>d`
    <button class="round" title=${t} aria-label=${t} @click=${o}>
      ${S(M)}
    </button>
  `;return d`
    <header>
      <h2 title=${e}>${e}</h2>
      ${H2(V,H)}
      ${r(l3,v(V.language,"together_open",{name:e}),C)}
      ${r(j,v(V.language,"together_remove",{name:e}),L)}
    </header>
  `}var Y=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.flows=[];this.path="";this._search="";this._roomy=new V2(this);this._shown=[];this._merged=z5([]);this._draw=(C,L)=>O4(this._shown,T,L);this._head=({id:C})=>{let L=this._shown.find(M=>M.flow_id===C);if(!L)return s;let e=()=>P(`${this.base}/${encodeURIComponent(C)}`),r=()=>this._show(this._ids.filter(M=>M!==C));return y4(this.hass,L,e,r)}}_text(C,L={}){return v(this.hass.language,C,L)}shouldUpdate(C){let L=C.get("hass");return C.size>1||!L||L.localize!==this.hass.localize||L.language!==this.hass.language||this._shown.some(({entity_id:e})=>L.states[e]!==this.hass.states[e])}willUpdate(C){if(!C.has("flows")&&!C.has("path"))return;let L=this._shown;this._shown=(d5(this.path)??[]).flatMap(r=>this.flows.find(M=>M.flow_id===r)??[]),L.length===this._shown.length&&this._shown.every(({flow_id:r,nodes:M,layout:t},o)=>r===L[o].flow_id&&M===L[o].nodes&&JSON.stringify(t)===JSON.stringify(L[o].layout))||(this._merged=z5(this._shown)),this._node&&!this._merged.nodes[this._node]&&(this._node=void 0)}_show(C){P(e2(this.base,C))}get _ids(){return this._shown.map(C=>C.flow_id)}_back(){P(this.base)}_nodeSelected(C){this._node=C.detail[0]}_searched(C){this._search=C.target.value}render(){return d`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${S(W1)}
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
          .beside=${this._roomy.yes&&!!this._node}
          @node-selected=${this._nodeSelected}
          >${this._roomy.yes?this._details():s}</flow-canvas
        >
        <aside>
          ${this._roomy.yes?s:this._details()} ${this._picker()}
        </aside>
      </main>
    `}_details(){if(!this._node)return s;let{flow:C,node:L}=g4(this._node),e=this._shown.find(r=>r.flow_id===C);return d`
      <flow-details
        .hass=${this.hass}
        .nodeId=${L}
        .node=${e.nodes[L]}
      ></flow-details>
    `}_picker(){let C=this._search.trim().toLowerCase(),L=this.flows.filter(r=>!this._shown.includes(r)),e=L.filter(({alias:r})=>r.toLowerCase().includes(C));return d`
      <section class="card">
        <h2>${this._text("together_add")}</h2>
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
        ${L.length&&!e.length?d`<p class="hint">${this._text("together_nothing")}</p>`:s}
      </section>
    `}_option({flow_id:C,alias:L}){return d`
      <button class="option" @click=${()=>this._show([...this._ids,C])}>
        ${S(U1)} <span>${L}</span>
      </button>
    `}};Y.styles=[k,Z1,y`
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
    `],m([l({attribute:!1})],Y.prototype,"hass",2),m([l()],Y.prototype,"base",2),m([l({type:Boolean,reflect:!0})],Y.prototype,"narrow",2),m([l({attribute:!1})],Y.prototype,"flows",2),m([l()],Y.prototype,"path",2),m([f()],Y.prototype,"_search",2),m([f()],Y.prototype,"_node",2),Y=m([O("flow-together")],Y);var w4={shows:({path:V,data:H})=>!!(H&&d5(V)),render:({hass:V,base:H,narrow:C,path:L,data:e})=>d`
    <flow-together
      .hass=${V}
      .base=${H}
      .narrow=${C}
      .flows=${e.flows}
      .path=${L}
    ></flow-together>
  `};var b4=[x4,w4,s4,h4];var r1=class extends h{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(L=>L()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){B0(()=>!!this.hass.debugConnection),this._connect()}_connect(){let{connection:C}=this.hass,L=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(L,"flows_reloaded"),C.subscribeMessage(L,{type:"flow/subscribe"})],this.hass.loadBackendTranslation?.("exceptions"),this._load()}_changed(C,L){return C.states[L.entity_id]!==this.hass.states[L.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let L=C.get("hass");return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||!this._data||this._data.flows.some(e=>this._changed(L,e))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),L=new Map(this._data?.flows.map(e=>[e.flow_id,e]));for(let e of C.flows){let r=L.get(e.flow_id);r&&JSON.stringify(r.nodes)===JSON.stringify(e.nodes)&&(e.nodes=r.nodes)}this._data=C,this._error=void 0}catch(C){R("the flows cannot be loaded",C),this._error=B(C,this.hass)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(L=>L.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(R(`there is no flow "${C}"`),this._gone=C)})}render(){let C=this._open,L={hass:this.hass,narrow:this.narrow,base:this._base,path:this.route?.path??"",flow:this._find(C),data:this._data,error:this._error,searching:!!C&&C!==this._gone,gone:!!C&&C===this._gone};return b4.find(e=>e.shows(L)).render(L)}};r1.styles=y`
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
  `,m([l({attribute:!1})],r1.prototype,"hass",2),m([l({type:Boolean,reflect:!0})],r1.prototype,"narrow",2),m([l({attribute:!1})],r1.prototype,"route",2),m([f()],r1.prototype,"_data",2),m([f()],r1.prototype,"_error",2),m([f()],r1.prototype,"_gone",2),r1=m([O("flow-panel")],r1);export{r1 as FlowPanel};
