// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var M4=Object.defineProperty;var e4=Object.getOwnPropertyDescriptor;var m=(V,H,C,L)=>{for(var M=L>1?void 0:L?e4(H,C):H,e=V.length-1,r;e>=0;e--)(r=V[e])&&(M=(L?r(H,C,M):r(M))||M);return L&&M&&M4(H,C,M),M};var s2=globalThis,x2=s2.ShadowRoot&&(s2.ShadyCSS===void 0||s2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,L5=Symbol(),P5=new WeakMap,J1=class{constructor(H,C,L){if(this._$cssResult$=!0,L!==L5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(x2&&H===void 0){let L=C!==void 0&&C.length===1;L&&(H=P5.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),L&&P5.set(C,H))}return H}toString(){return this.cssText}},B5=V=>new J1(typeof V=="string"?V:V+"",void 0,L5),w=(V,...H)=>{let C=V.length===1?V[0]:H.reduce((L,M,e)=>L+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+V[e+1],V[0]);return new J1(C,V,L5)},_5=(V,H)=>{if(x2)V.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let L=document.createElement("style"),M=s2.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=C.cssText,V.appendChild(L)}},M5=x2?V=>V:V=>V instanceof CSSStyleSheet?(H=>{let C="";for(let L of H.cssRules)C+=L.cssText;return B5(C)})(V):V;var{is:r4,defineProperty:t4,getOwnPropertyDescriptor:o4,getOwnPropertyNames:i4,getOwnPropertySymbols:a4,getPrototypeOf:A4}=Object,v2=globalThis,T5=v2.trustedTypes,n4=T5?T5.emptyScript:"",d4=v2.reactiveElementPolyfillSupport,C2=(V,H)=>V,H2={toAttribute(V,H){switch(H){case Boolean:V=V?n4:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,H){let C=V;switch(H){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},Z2=(V,H)=>!r4(V,H),R5={attribute:!0,type:String,converter:H2,reflect:!1,useDefault:!1,hasChanged:Z2};Symbol.metadata??=Symbol("metadata"),v2.litPropertyMetadata??=new WeakMap;var r1=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=R5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(H,L,C);M!==void 0&&t4(this.prototype,H,M)}}static getPropertyDescriptor(H,C,L){let{get:M,set:e}=o4(this.prototype,H)??{get(){return this[C]},set(r){this[C]=r}};return{get:M,set(r){let t=M?.call(this);e?.call(this,r),this.requestUpdate(H,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??R5}static _$Ei(){if(this.hasOwnProperty(C2("elementProperties")))return;let H=A4(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(C2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C2("properties"))){let C=this.properties,L=[...i4(C),...a4(C)];for(let M of L)this.createProperty(M,C[M])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[L,M]of C)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let M=this._$Eu(C,L);M!==void 0&&this._$Eh.set(M,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let L=new Set(H.flat(1/0).reverse());for(let M of L)C.unshift(M5(M))}else H!==void 0&&C.push(M5(H));return C}static _$Eu(H,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(H.set(L,this[L]),delete this[L]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _5(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,L){this._$AK(H,L)}_$ET(H,C){let L=this.constructor.elementProperties.get(H),M=this.constructor._$Eu(H,L);if(M!==void 0&&L.reflect===!0){let e=(L.converter?.toAttribute!==void 0?L.converter:H2).toAttribute(C,L.type);this._$Em=H,e==null?this.removeAttribute(M):this.setAttribute(M,e),this._$Em=null}}_$AK(H,C){let L=this.constructor,M=L._$Eh.get(H);if(M!==void 0&&this._$Em!==M){let e=L.getPropertyOptions(M),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:H2;this._$Em=M;let t=r.fromAttribute(C,e.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(H,C,L,M=!1,e){if(H!==void 0){let r=this.constructor;if(M===!1&&(e=this[H]),L??=r.getPropertyOptions(H),!((L.hasChanged??Z2)(e,C)||L.useDefault&&L.reflect&&e===this._$Ej?.get(H)&&!this.hasAttribute(r._$Eu(H,L))))return;this.C(H,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:L,reflect:M,wrapped:e},r){L&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,r??C??this[H]),e!==!0||r!==void 0)||(this._$AL.has(H)||(this.hasUpdated||L||(C=void 0),this._$AL.set(H,C)),M===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,e]of this._$Ep)this[M]=e;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,e]of L){let{wrapped:r}=e,t=this[M];r!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,e,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw H=!1,this._$EM(),L}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};r1.elementStyles=[],r1.shadowRootOptions={mode:"open"},r1[C2("elementProperties")]=new Map,r1[C2("finalized")]=new Map,d4?.({ReactiveElement:r1}),(v2.reactiveElementVersions??=[]).push("2.1.2");var r5=globalThis,F5=V=>V,u2=r5.trustedTypes,E5=u2?u2.createPolicy("lit-html",{createHTML:V=>V}):void 0,t5="$lit$",t1=`lit$${Math.random().toFixed(9).slice(2)}$`,o5="?"+t1,p4=`<${o5}>`,O1=document,L2=()=>O1.createComment(""),M2=V=>V===null||typeof V!="object"&&typeof V!="function",i5=Array.isArray,U5=V=>i5(V)||typeof V?.[Symbol.iterator]=="function",e5=`[ 	
\f\r]`,V2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$5=/-->/g,D5=/>/g,f1=RegExp(`>|${e5}(?:([^\\s"'>=/]+)(${e5}*=${e5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),N5=/'/g,W5=/"/g,z5=/^(?:script|style|textarea|title)$/i,a5=V=>(H,...C)=>({_$litType$:V,strings:H,values:C}),p=a5(1),Y=a5(2),l9=a5(3),q=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),I5=new WeakMap,g1=O1.createTreeWalker(O1,129);function G5(V,H){if(!i5(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return E5!==void 0?E5.createHTML(H):H}var Q5=(V,H)=>{let C=V.length-1,L=[],M,e=H===2?"<svg>":H===3?"<math>":"",r=V2;for(let t=0;t<C;t++){let o=V[t],a,n,i=-1,A=0;for(;A<o.length&&(r.lastIndex=A,n=r.exec(o),n!==null);)A=r.lastIndex,r===V2?n[1]==="!--"?r=$5:n[1]!==void 0?r=D5:n[2]!==void 0?(z5.test(n[2])&&(M=RegExp("</"+n[2],"g")),r=f1):n[3]!==void 0&&(r=f1):r===f1?n[0]===">"?(r=M??V2,i=-1):n[1]===void 0?i=-2:(i=r.lastIndex-n[2].length,a=n[1],r=n[3]===void 0?f1:n[3]==='"'?W5:N5):r===W5||r===N5?r=f1:r===$5||r===D5?r=V2:(r=f1,M=void 0);let d=r===f1&&V[t+1].startsWith("/>")?" ":"";e+=r===V2?o+p4:i>=0?(L.push(a),o.slice(0,i)+t5+o.slice(i)+t1+d):o+t1+(i===-2?t:d)}return[G5(V,e+(V[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),L]},e2=class V{constructor({strings:H,_$litType$:C},L){let M;this.parts=[];let e=0,r=0,t=H.length-1,o=this.parts,[a,n]=Q5(H,C);if(this.el=V.createElement(a,L),g1.currentNode=this.el.content,C===2||C===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(M=g1.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let i of M.getAttributeNames())if(i.endsWith(t5)){let A=n[r++],d=M.getAttribute(i).split(t1),l=/([.?@])?(.*)/.exec(A);o.push({type:1,index:e,name:l[2],strings:d,ctor:l[1]==="."?S2:l[1]==="?"?h2:l[1]==="@"?f2:w1}),M.removeAttribute(i)}else i.startsWith(t1)&&(o.push({type:6,index:e}),M.removeAttribute(i));if(z5.test(M.tagName)){let i=M.textContent.split(t1),A=i.length-1;if(A>0){M.textContent=u2?u2.emptyScript:"";for(let d=0;d<A;d++)M.append(i[d],L2()),g1.nextNode(),o.push({type:2,index:++e});M.append(i[A],L2())}}}else if(M.nodeType===8)if(M.data===o5)o.push({type:2,index:e});else{let i=-1;for(;(i=M.data.indexOf(t1,i+1))!==-1;)o.push({type:7,index:e}),i+=t1.length-1}e++}}static createElement(H,C){let L=O1.createElement("template");return L.innerHTML=H,L}};function y1(V,H,C=V,L){if(H===q)return H;let M=L!==void 0?C._$Co?.[L]:C._$Cl,e=M2(H)?void 0:H._$litDirective$;return M?.constructor!==e&&(M?._$AO?.(!1),e===void 0?M=void 0:(M=new e(V),M._$AT(V,C,L)),L!==void 0?(C._$Co??=[])[L]=M:C._$Cl=M),M!==void 0&&(H=y1(V,M._$AS(V,H.values),M,L)),H}var c2=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:L}=this._$AD,M=(H?.creationScope??O1).importNode(C,!0);g1.currentNode=M;let e=g1.nextNode(),r=0,t=0,o=L[0];for(;o!==void 0;){if(r===o.index){let a;o.type===2?a=new F1(e,e.nextSibling,this,H):o.type===1?a=new o.ctor(e,o.name,o.strings,this,H):o.type===6&&(a=new g2(e,this,H)),this._$AV.push(a),o=L[++t]}r!==o?.index&&(e=g1.nextNode(),r++)}return g1.currentNode=O1,M}p(H){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(H,L,C),C+=L.strings.length-2):L._$AI(H[C])),C++}},F1=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,L,M){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=y1(this,H,C),M2(H)?H===x||H==null||H===""?(this._$AH!==x&&this._$AR(),this._$AH=x):H!==this._$AH&&H!==q&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):U5(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==x&&M2(this._$AH)?this._$AA.nextSibling.data=H:this.T(O1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:L}=H,M=typeof L=="number"?this._$AC(H):(L.el===void 0&&(L.el=e2.createElement(G5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(C);else{let e=new c2(M,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(H){let C=I5.get(H.strings);return C===void 0&&I5.set(H.strings,C=new e2(H)),C}k(H){i5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,M=0;for(let e of H)M===C.length?C.push(L=new V(this.O(L2()),this.O(L2()),this,this.options)):L=C[M],L._$AI(e),M++;M<C.length&&(this._$AR(L&&L._$AB.nextSibling,M),C.length=M)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let L=F5(H).nextSibling;F5(H).remove(),H=L}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},w1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,L,M,e){this.type=1,this._$AH=x,this._$AN=void 0,this.element=H,this.name=C,this._$AM=M,this.options=e,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=x}_$AI(H,C=this,L,M){let e=this.strings,r=!1;if(e===void 0)H=y1(this,H,C,0),r=!M2(H)||H!==this._$AH&&H!==q,r&&(this._$AH=H);else{let t=H,o,a;for(H=e[0],o=0;o<e.length-1;o++)a=y1(this,t[L+o],C,o),a===q&&(a=this._$AH[o]),r||=!M2(a)||a!==this._$AH[o],a===x?H=x:H!==x&&(H+=(a??"")+e[o+1]),this._$AH[o]=a}r&&!M&&this.j(H)}j(H){H===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},S2=class extends w1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===x?void 0:H}},h2=class extends w1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==x)}},f2=class extends w1{constructor(H,C,L,M,e){super(H,C,L,M,e),this.type=5}_$AI(H,C=this){if((H=y1(this,H,C,0)??x)===q)return;let L=this._$AH,M=H===x&&L!==x||H.capture!==L.capture||H.once!==L.once||H.passive!==L.passive,e=H!==x&&(L===x||M);M&&this.element.removeEventListener(this.name,this,L),e&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},g2=class{constructor(H,C,L){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(H){y1(this,H)}},K5={M:t5,P:t1,A:o5,C:1,L:Q5,R:c2,D:U5,V:y1,I:F1,H:w1,N:h2,U:f2,B:S2,F:g2},m4=r5.litHtmlPolyfillSupport;m4?.(e2,F1),(r5.litHtmlVersions??=[]).push("3.3.3");var j5=(V,H,C)=>{let L=C?.renderBefore??H,M=L._$litPart$;if(M===void 0){let e=C?.renderBefore??null;L._$litPart$=M=new F1(H.insertBefore(L2(),e),e,void 0,C??{})}return M._$AI(V),M};var A5=globalThis,h=class extends r1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=j5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};h._$litElement$=!0,h.finalized=!0,A5.litElementHydrateSupport?.({LitElement:h});var l4=A5.litElementPolyfillSupport;l4?.({LitElement:h});(A5.litElementVersions??=[]).push("4.2.2");var O=V=>(H,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(V,H)}):customElements.define(V,H)};var s4={attribute:!0,type:String,converter:H2,reflect:!1,hasChanged:Z2},x4=(V=s4,H,C)=>{let{kind:L,metadata:M}=C,e=globalThis.litPropertyMetadata.get(M);if(e===void 0&&globalThis.litPropertyMetadata.set(M,e=new Map),L==="setter"&&((V=Object.create(V)).wrapped=!0),e.set(C.name,V),L==="accessor"){let{name:r}=C;return{set(t){let o=H.get.call(this);H.set.call(this,t),this.requestUpdate(r,o,V,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,V,t),t}}}if(L==="setter"){let{name:r}=C;return function(t){let o=this[r];H.call(this,t),this.requestUpdate(r,o,V,!0,t)}}throw Error("Unsupported decorator location: "+L)};function s(V){return(H,C)=>typeof C=="object"?x4(V,H,C):((L,M,e)=>{let r=M.hasOwnProperty(e);return M.constructor.createProperty(e,L),r?Object.getOwnPropertyDescriptor(M,e):void 0})(V,H,C)}function g(V){return s({...V,state:!0,attribute:!1})}var b1=(V,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(V,H,C),C);function o1(V,H){return(C,L,M)=>{let e=r=>r.renderRoot?.querySelector(V)??null;if(H){let{get:r,set:t}=typeof L=="object"?C:M??(()=>{let o=Symbol();return{get(){return this[o]},set(a){this[o]=a}}})();return b1(C,L,{get(){let o=r.call(this);return o===void 0&&(o=e(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return b1(C,L,{get(){return e(this)}})}}var n5={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",cancel:"Cancel",edit_title:"Editing {name}",edit_help:"Drag a node to move it. Drag from a dot to another node to connect them. Choose a line to remove it. Select more nodes with Shift, or drag a box with it.",edit_help_phone:"Tap a dot and then the node it leads to. Tap a line to remove it. Moving nodes works on a wide screen.",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose \u201CAdd trigger\u201D at \u201CAdd a node\u201D.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",connections:"Leads to",connections_none:"This node leads nowhere yet.",disconnect:"Remove the connection to {name}",port_next:"next",redo:"Redo",run_nodes:"Run the action now",run_nodes_done:"Done: {name}",run_nodes_failed:"{name} failed: {error}",select_all:"Select all",selected:"{count} nodes selected",selected_help:"Drag one to move them all. The buttons above the drawing work on all of them.",duplicate:"Duplicate",copy:"Copy",cut:"Cut",paste:"Paste",disconnect_nodes:"Remove all connections",enable:"Enable",disable:"Disable",toggle:"Switch enabled and disabled",align_left:"Align left",align_right:"Align right",align_top:"Align top",align_bottom:"Align bottom",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Snap to grid",grid:"Grid",minimap:"Minimap",minimap_help:"Click or drag to look somewhere else"};var q5={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",cancel:"Annuleren",edit_title:"{name} bewerken",edit_help:"Sleep een node om hem te verplaatsen. Sleep van een bolletje naar een andere node om ze te verbinden. Kies een lijn om ze te verwijderen. Selecteer meer nodes met Shift, of trek er een kader mee.",edit_help_phone:"Tik op een bolletje en dan op de node die erna komt. Tik op een lijn om ze te verwijderen. Nodes verplaatsen kan op een breed scherm.",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies \u201CTrigger toevoegen\u201D bij \u201CNode toevoegen\u201D.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",connections:"Gaat naar",connections_none:"Deze node gaat nog nergens naartoe.",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder",redo:"Opnieuw",run_nodes:"Actie nu uitvoeren",run_nodes_done:"Uitgevoerd: {name}",run_nodes_failed:"{name} is mislukt: {error}",select_all:"Alles selecteren",selected:"{count} nodes geselecteerd",selected_help:"Versleep er een om ze allemaal te verplaatsen. De knoppen boven de tekening werken op allemaal.",duplicate:"Dupliceren",copy:"Kopi\xEBren",cut:"Knippen",paste:"Plakken",disconnect_nodes:"Alle verbindingen verwijderen",enable:"Inschakelen",disable:"Uitschakelen",toggle:"In- en uitgeschakeld omwisselen",align_left:"Links uitlijnen",align_right:"Rechts uitlijnen",align_top:"Boven uitlijnen",align_bottom:"Onder uitlijnen",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete",snap:"Vastklikken op raster",grid:"Raster",minimap:"Minimap",minimap_help:"Klik of sleep om ergens anders te kijken"};var v4={en:n5,nl:q5};function v(V,H,C={}){return(v4[(V??"en").split("-")[0]]??n5)[H].replace(/\{(\w+)\}/g,(M,e)=>String(C[e]??""))}var V1=V=>V==null?[]:Array.isArray(V)?V:[V],T=V=>typeof V=="object"&&V!==null&&!Array.isArray(V);function k(V,H){let C=V??{},{translation_domain:L,translation_key:M}=C;return(L&&M?H.localize?.(`component.${L}.exceptions.${M}.message`,C.translation_placeholders??{}):void 0)||String(C.message??V)}function O2(V,H){let C=V.states[String(H)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(H)}function k1(V,H,C){let L=H?V.states[H]:void 0,M=String(C);if(!L)return M;if(typeof C=="string"&&V.formatEntityState)return V.formatEntityState(L,C);let e=L.attributes.unit_of_measurement;return e?`${M} ${String(e)}`:M}function Q(V,H,C=!1){let L=new Date(H),M=V.locale?.time_zone==="server"?V.config.time_zone:void 0,e=V.locale?.time_format,r={timeZone:M,hour:"2-digit",minute:"2-digit",second:"2-digit"};(e==="12"||e==="24")&&(r.hourCycle=e==="12"?"h12":"h23");let t=o=>o.toLocaleDateString("en-CA",{timeZone:M});return C&&t(L)!==t(new Date)&&(r.day="numeric",r.month="short"),new Intl.DateTimeFormat(V.language,r).format(L)}function r2(V,H){let C=(o,a)=>new Intl.NumberFormat(V.language,{style:"unit",unit:a,unitDisplay:"short",maximumFractionDigits:o<10&&a==="second"?1:0}).format(o);if(H<60)return C(H,"second");let[L,M,e]=H<3600?["minute","second",60]:["hour","minute",3600],r=Math.floor(H%e/(e/60)),t=C(Math.floor(H/e),L);return r?`${t} ${C(r,M)}`:t}var y2=V=>V.finished?(Date.parse(V.finished)-Date.parse(V.started))/1e3:0;function Y5(V){if(typeof V=="number")return V;if(typeof V=="string"){let L=V.split(":").map(Number);if(L.some(Number.isNaN)||L.length>3)return;if(L.length===1)return L[0];let[M=0,e=0,r=0]=L;return M*3600+e*60+r}if(!T(V))return;let H={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[L,M]of Object.entries(V)){let e=Number(M)*(H[L]??NaN);if(Number.isNaN(e))return;C+=e}return C}function t2(V,H,C){let L=[];return H!==void 0&&L.push(v(V.language,"above",{limit:String(H)})),C!==void 0&&L.push(v(V.language,"below",{limit:String(C)})),L.join(` ${v(V.language,"and")} `)}var w2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var X5="M4 22H2V2H4V22M22 7H6V10H22V7M16 14H6V17H16V14Z",J5="M20 2H22V22H20V2M2 10H18V7H2V10M8 17H18V14H8V17Z",C3="M22 22H2V20H22V22M10 2H7V18H10V2M17 8H14V18H17V8Z";var H3="M22 2V4H2V2H22M7 22H10V6H7V22M14 16H17V6H14V16Z";var b2="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var V3="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var L3="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z";var d5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",M3="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var e3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var r3="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var d1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var t3="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var o3="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",i3="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",a3="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",A3="M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z";var E1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var n3="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var d3="M7,2V13H10V22L17,10H13L17,2H7Z";var p3="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var m3="M10,4V8H14V4H10M16,4V8H20V4H16M16,10V14H20V10H16M16,16V20H20V16H16M14,20V16H10V20H14M8,20V16H4V20H8M8,14V10H4V14H8M8,8V4H4V8H8M10,14H14V10H10V14M4,2H20A2,2 0 0,1 22,4V20A2,2 0 0,1 20,22H4C2.92,22 2,21.1 2,20V4A2,2 0 0,1 4,2Z";var l3="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var s3="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var x3="M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.43 19.12,14.63 17.79,15L19.25,16.44C20.88,15.61 22,13.95 22,12A5,5 0 0,0 17,7M16,11H13.81L15.81,13H16V11M2,4.27L5.11,7.38C3.29,8.12 2,9.91 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12C3.9,10.41 5.11,9.1 6.66,8.93L8.73,11H8V13H10.73L13,15.27V17H14.73L18.74,21L20,19.74L3.27,3L2,4.27Z";var v3="M3,7V13A9,9 0 0,0 12,22A9,9 0 0,0 21,13V7H17V13A5,5 0 0,1 12,18A5,5 0 0,1 7,13V7M17,5H21V2H17M3,5H7V2H3";var Z3="M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z";var u3="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var c3="M19,13H5V11H19V13Z";var k2="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var S3="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var $1="M8,5.14V19.14L19,12.14L8,5.14Z";var P2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var h3="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var f3="M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z";var g3="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var O3="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var y3="M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z";var p5="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var w3="M18,18H6V6H18V18Z",b3="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var k3="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var P3="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z";var B3="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var _3="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var B2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},D1=V=>(...H)=>({_$litDirective$:V,values:H}),p1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,L){this._$Ct=H,this._$AM=C,this._$Ci=L}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var L1=D1(class extends p1{constructor(V){if(super(V),V.type!==B2.ATTRIBUTE||V.name!=="class"||V.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(V){return" "+Object.keys(V).filter(H=>V[H]).join(" ")+" "}update(V,[H]){if(this.st===void 0){this.st=new Set,V.strings!==void 0&&(this.nt=new Set(V.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in H)H[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(H)}let C=V.element.classList;for(let L of this.st)L in H||(C.remove(L),this.st.delete(L));for(let L in H){let M=!!H[L];M===this.st.has(L)||this.nt?.has(L)||(M?(C.add(L),this.st.add(L)):(C.remove(L),this.st.delete(L)))}return q}});var T3=V=>V??x;var f=(V,H)=>p`
  <svg
    class="icon"
    viewBox="0 0 24 24"
    role=${H?"img":"presentation"}
    aria-label=${H??""}
  >
    ${Y`<path d=${V}></path>`}
  </svg>
`,N1={not_started:k2,queued:r3,running:h3,done:d5,yes:d5,no:t3,skipped:k2,stopped:b3,cancelled:k2,error:w2};var B=w`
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
`,m1=w`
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
`,W1=w`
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
`;var m5=(V,H)=>typeof V=="function"?V(H):V;var Z4="input, textarea, select, [contenteditable], [role=dialog], flow-settings, flow-fields, flow-properties";function E3(V,H){return[(H?V.metaKey:V.ctrlKey)&&"ctrl",V.shiftKey&&"shift",V.altKey&&"alt",V.key.toLowerCase()].filter(Boolean).join("+")}function $3(V,H,C){return V.flat().find(L=>L.shortcuts?.includes(C)&&!L.hidden?.(H)&&(L.enabled?.(H)??!0))}function D3(V,H){if(V.defaultPrevented)return!1;let C=V.composedPath();return C.some(L=>L instanceof Element&&L.matches(Z4))||V.key.toLowerCase()==="c"&&String(getSelection())?!1:C[0]===document.body||C.includes(H)}var R3={ctrl:"key_ctrl",shift:"key_shift",alt:"key_alt",enter:"key_enter",delete:"key_delete"},F3={arrowleft:"\u2190",arrowright:"\u2192",arrowup:"\u2191",arrowdown:"\u2193"};function N3(V,H,C){let L=M=>M==="ctrl"&&C?"\u2318":F3[M]?F3[M]:R3[M]?v(H,R3[M]):M.toUpperCase();return V.split("+").map(L).join("+")}var W3=/Mac|iP/.test(navigator.platform),i1=class extends h{constructor(){super(...arguments);this.language="en";this.groups=[];this.disabled=!1;this._key=C=>{let L=this.getRootNode().host;if(this.disabled||!L||!D3(C,L))return;let M=$3(this.groups,this.context,E3(C,W3));M&&(C.preventDefault(),M.run(this.context))}}willUpdate(C){C.has("groups")&&this.setAttribute("role","toolbar")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._key)}render(){return this.groups.map(C=>C.filter(L=>!L.hidden?.(this.context))).filter(C=>C.length).map(C=>p`<div class="group">
            ${C.map(L=>this._button(L))}
          </div>`)}_button(C){let{language:L,context:M}=this,e=v(L,m5(C.label,M)),[r]=C.shortcuts??[],t=r?`${e} (${N3(r,L,W3)})`:e,o=C.count?.(M),a=()=>C.run(M);return p`
      <button
        class=${L1({round:!0,danger:!!C.danger})}
        title=${t}
        aria-label=${e}
        aria-pressed=${T3(C.pressed&&(C.pressed(M)?"true":"false"))}
        ?disabled=${this.disabled||!(C.enabled?.(M)??!0)}
        @click=${a}
      >
        ${f(m5(C.icon,M))}
        ${o?p`<span class="count">${o}</span>`:x}
      </button>
    `}};i1.styles=[B,w`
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
    `],m([s()],i1.prototype,"language",2),m([s({attribute:!1})],i1.prototype,"groups",2),m([s({attribute:!1,hasChanged:()=>!0})],i1.prototype,"context",2),m([s({type:Boolean})],i1.prototype,"disabled",2),i1=m([O("flow-actions")],i1);var{I:u4}=K5,I3=V=>V;var U3=()=>document.createComment(""),I1=(V,H,C)=>{let L=V._$AA.parentNode,M=H===void 0?V._$AB:H._$AA;if(C===void 0){let e=L.insertBefore(U3(),M),r=L.insertBefore(U3(),M);C=new u4(e,r,V,V.options)}else{let e=C._$AB.nextSibling,r=C._$AM,t=r!==V;if(t){let o;C._$AQ?.(V),C._$AM=V,C._$AP!==void 0&&(o=V._$AU)!==r._$AU&&C._$AP(o)}if(e!==M||t){let o=C._$AA;for(;o!==e;){let a=I3(o).nextSibling;I3(L).insertBefore(o,M),o=a}}}return C},l1=(V,H,C=V)=>(V._$AI(H,C),V),c4={},_2=(V,H=c4)=>V._$AH=H,z3=V=>V._$AH,T2=V=>{V._$AR(),V._$AA.remove()};var G3=(V,H,C)=>{let L=new Map;for(let M=H;M<=C;M++)L.set(V[M],M);return L},Q3=D1(class extends p1{constructor(V){if(super(V),V.type!==B2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(V,H,C){let L;C===void 0?C=H:H!==void 0&&(L=H);let M=[],e=[],r=0;for(let t of V)M[r]=L?L(t,r):r,e[r]=C(t,r),r++;return{values:e,keys:M}}render(V,H,C){return this.dt(V,H,C).values}update(V,[H,C,L]){let M=z3(V),{values:e,keys:r}=this.dt(H,C,L);if(!Array.isArray(M))return this.ut=r,e;let t=this.ut??=[],o=[],a,n,i=0,A=M.length-1,d=0,l=e.length-1;for(;i<=A&&d<=l;)if(M[i]===null)i++;else if(M[A]===null)A--;else if(t[i]===r[d])o[d]=l1(M[i],e[d]),i++,d++;else if(t[A]===r[l])o[l]=l1(M[A],e[l]),A--,l--;else if(t[i]===r[l])o[l]=l1(M[i],e[l]),I1(V,o[l+1],M[i]),i++,l--;else if(t[A]===r[d])o[d]=l1(M[A],e[d]),I1(V,M[i],M[A]),A--,d++;else if(a===void 0&&(a=G3(r,d,l),n=G3(t,i,A)),a.has(t[i]))if(a.has(t[A])){let Z=n.get(r[d]),P=Z!==void 0?M[Z]:null;if(P===null){let _=I1(V,M[i]);l1(_,e[d]),o[d]=_}else o[d]=l1(P,e[d]),I1(V,M[i],P),M[Z]=null;d++}else T2(M[A]),A--;else T2(M[i]),i++;for(;d<=l;){let Z=I1(V,o[l+1]);l1(Z,e[d]),o[d++]=Z}for(;i<=A;){let Z=M[i++];Z!==null&&T2(Z)}return this.ut=r,_2(V,o),q}});var K3={numeric_state:(V,H,C)=>`${C} ${t2(V,H.above,H.below)}`,state:(V,H,C)=>{let L=V1(H.entity_id)[0],M=V1(H.to??H.state);return!M.length||M.some(T)?C:`${C}: ${M.map(e=>k1(V,L,e)).join(", ")}`}},S4=["at","event_type","event","topic","id"];function R2(V,H,C){let L=l5(V,C.entity_id);if(Object.hasOwn(K3,H))return K3[H](V,C,L);let M=S4.map(r=>C[r]).find(r=>r!=null),e=V1(M).filter(r=>!T(r));return[H.replaceAll("_"," "),L,e.join(", ")].filter(Boolean).join(" \xB7 ")}var l5=(V,H)=>V1(H).map(C=>O2(V,C)).join(", ");var h4=["if","choose","parallel","sequence","triggers"],f4=["alias","enabled"];function o2(V,H){let C=Q(V,H.started);return H.outcome==="running"?v(V.language,"busy_since",{time:C}):H.outcome==="stopped"?v(V.language,"timed_out"):v(V.language,"done_at",{time:C})}var i2={type:"action",label:"type_action",icon:$1,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],runs:!0,editor:"action",refuses:V=>h4.find(H=>H in V),nameOf:V=>["event","scene"].find(H=>H in V),describe(V,H){let C=H.action??H.service;if(typeof C=="string"){let L=T(H.target)?H.target.entity_id:void 0;return[C,l5(V,L)].filter(Boolean).join(" \xB7 ")}return Object.keys(H).find(L=>!f4.includes(L))??""},explain:(V,H,C)=>o2(V,C)};var g4=["and","or","not"],j3=V=>V.condition??g4.find(H=>H in V);function O4(V){let H=Object.entries(V.details).filter(([C,L])=>C!==""&&L.result&&"state"in L.result);return H.length===1?H[0][1]:void 0}var q3={type:"condition",label:"type_condition",icon:l3,color:"var(--purple-color, #926bc7)",matches:V=>j3(V)!==void 0||"condition"in V,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(V,H)=>R2(V,String(j3(H)),H),explain(V,H,C){let L=(i,A={})=>v(V.language,i,A),M=C.outcome==="yes";if(C.error){let i=k(C.error,V);return L("no_error",{error:i})}let e=O4(C)?.result;if(!e)return L(M?"yes_plain":"no_plain");let r=V1(H.config.entity_id)[0],t=H.config.attribute===void 0?r:void 0,o=k1(V,t,e.state),a=M?t2(V,H.config.above,H.config.below):t2(V,e.wanted_state_above,e.wanted_state_below);if(a)return M?L("yes_limits",{value:o,limits:a}):L("no_value",{value:o,wanted:a});if(M)return L("yes_value",{value:o});let n=V1(H.config.state??e.wanted_state);return!n.length||n.some(T)?L("no_plain"):L("no_value",{value:o,wanted:n.map(i=>k1(V,t,i)).join(", ")})}};var F2=V=>T(V.repeat)?V.repeat:{},Y3={type:"repeat",label:"type_repeat",icon:O3,color:"var(--purple-color, #926bc7)",matches:V=>"repeat"in V,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:V=>"while"in F2(V)||"until"in F2(V)?"repeat":void 0,clean(V){if(!T(V.repeat))return V;let{sequence:H,...C}=V.repeat;return{...V,repeat:C}},editor(V){let H=F2(V);return!("for_each"in H)&&typeof H.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:H.count,change:L=>({...V,repeat:L===void 0?null:{count:L}})}]:[{label:"type_repeat",selector:{object:{}},value:H,change:L=>({...V,repeat:L})}]},describe(V,H){let C=F2(H);if("count"in C)return v(V.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let L=V1(C.for_each).map(M=>T(M)?"\u2026":String(M)).join(", ");return v(V.language,"repeat_each",{items:L})}return v(V.language,"repeat_endless")},explain(V,H,C){let L=C.details.repeat?.result??{},{index:M,count:e,item:r,finished:t}=L;if(t)return v(V.language,"rounds_done",{count:e??0});if(M===void 0)return"";let a=e!=null?r===void 0?"round_of":"round_item":"round",n=T(r)||Array.isArray(r)?"\u2026":r??"";return v(V.language,a,{index:M,count:e??"",item:n})}};var X3={type:"stop",label:"type_stop",icon:w3,color:"var(--quiet)",matches:V=>"stop"in V,ports:()=>[],editor:"action",describe:(V,H)=>H.stop?String(H.stop):"",explain:V=>v(V.language,"stopped")};var J3={type:"trigger",label:"type_trigger",icon:d3,color:"var(--amber-color, #c77700)",starts:!0,matches:V=>"trigger"in V||"platform"in V,ports:()=>["next"],editor:"trigger",describe:(V,H)=>R2(V,String(H.trigger??H.platform),H),explain(V,H,C){let L=Q(V,C.started),M=C.details.trigger;if(!M||M.platform===null)return v(V.language,"manual",{time:L});let e=M.entity_id,r=M.to_state;return typeof e=="string"&&r!==void 0&&r!==null?v(V.language,"became",{name:O2(V,e),state:k1(V,e,r),time:L}):v(V.language,"fired",{time:L})}};var C0={type:"variables",label:"type_variables",icon:_3,color:"var(--quiet)",matches:V=>"variables"in V&&!("action"in V),ports:()=>["next","on_error"],editor:"action",describe:(V,H)=>Object.keys(H.variables??{}).join(", "),explain:(V,H,C)=>o2(V,C)};var H0={type:"wait_for_all",label:"type_wait_for_all",icon:V3,color:"var(--quiet)",matches:V=>"wait_for_all"in V,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:V=>v(V.language,"merge"),explain:(V,H,C)=>v(V.language,C.outcome==="running"?"paths_waiting":"paths_in")};var V0=["delay","wait_for_trigger","wait_template"],L0={type:"wait",label:"type_action",icon:k3,color:i2.color,matches:V=>V0.some(H=>H in V),ports:V=>"timeout"in V&&!("delay"in V)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:V=>V0.find(H=>H in V),describe(V,H){if(!("delay"in H))return v(V.language,"wait_event");let C=Y5(H.delay),L=C===void 0?"\u2026":r2(V,C);return v(V.language,"wait",{duration:L})},explain(V,H,C){return C.outcome==="no"?v(V.language,"too_late"):C.outcome==="running"?v(V.language,"waiting_since",{time:Q(V,C.started)}):C.outcome==="stopped"?o2(V,C):v(V.language,"waited",{duration:r2(V,y2(C))})}};var E2=[J3,q3,X3,Y3,H0,C0,L0,i2],y4=new Map(E2.map(V=>[V.type,V])),P1=V=>E2.find(H=>H.matches(V)),y=V=>y4.get(V.type)??i2,s1=V=>y(V).ports(V.config);function a2(V,H){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return y(V).portText?.[H]??C[H]}function s5(V,H){let C=y2(H);return C<.1?"":r2(V,C)}function z(V,H){let C=H.config.alias;if(typeof C=="string"&&C)return C;let L=V.replaceAll("_"," ").trim()||V;return L.charAt(0).toUpperCase()+L.slice(1)}var A2=(V,H)=>y(H).describe(V,H.config);function x5(V,H,C){return C.outcome==="error"?v(V.language,"failed",{error:k(C.error??"",V)}):C.outcome==="skipped"?v(V.language,"skipped"):C.outcome==="cancelled"?v(V.language,"interrupted"):y(H).explain?.(V,H,C)??""}function $2(V,H,C,L){let M=n2(L,H);return M?x5(V,C,M):v(V.language,L.visits[H]?"times":"not_reached",{count:L.visits[H]??0})}function n2(V,H){return V.steps.findLast(C=>C.node===H)}var w4=["next","then","else","on_error"];function M0(V){let H=[];for(let[C,L]of Object.entries(V))for(let M of w4)for(let e of L.links[M]??[])V[e]&&H.push({from:C,port:M,to:e,back:!1,via:[]});return H}function D2(V,H){let C=new Map;for(let t of H)C.set(t.from,[...C.get(t.from)??[],t]);let L=new Map,M=[],e=Object.keys(V),r=[...e.filter(t=>y(V[t]).starts),...e.filter(t=>!H.some(o=>o.to===t)),...e];for(let t of r){if(L.has(t))continue;L.set(t,"open"),M.push(t);let o=[{id:t,index:0}];for(;o.length;){let a=o[o.length-1],n=C.get(a.id)?.[a.index++];n?L.get(n.to)==="open"?n.back=!0:L.has(n.to)||(L.set(n.to,"open"),M.push(n.to),o.push({id:n.to,index:0})):(L.set(a.id,"closed"),o.pop())}}return M}function e0(V,H){let C=new Map(V.map(M=>[M,0])),L=H.filter(M=>!M.back);for(let M=!0;M;){M=!1;for(let{from:e,to:r}of L){let t=C.get(e)+1;C.get(r)<t&&(C.set(r,t),M=!0)}}return C}var N2={next:0,then:-.25,else:.25,on_error:.5};var b4=12,k4=8,t0=V=>V.reduce((H,C)=>H+C,0)/V.length;function r0(V,H,C){let L=-1/0,M=V.map((r,t)=>{let o=Math.max(H[t],L+r.size/2);return L=o+r.size/2+C,o}),e=t0(M.map((r,t)=>H[t]-r));V.forEach((r,t)=>{r.cross=M[t]+e})}function o0(V,H,C,L){let M=D2(V,H),e=e0(M,H),r=new Map,t=[],o=(A,d,l)=>{let Z={id:A,layer:d,cross:0,size:l};r.set(A,Z),(t[d]??=[]).push(Z)};for(let A of M)o(A,e.get(A),C);let a=[];H.forEach((A,d)=>{if(A.back)return;let l=A.from,Z=Math.sign(N2[A.port])*(A.port==="on_error"?2:1);for(let P=e.get(A.from)+1;P<e.get(A.to);P++){let _=`#${d}.${P}`;o(_,P,b4),A.via.push(_),a.push([l,_,Z]),l=_}a.push([l,A.to,Z])});let n=new Map,i=new Map;for(let[A,d,l]of a)i.set(A,[...i.get(A)??[],[d,l]]),n.set(d,[...n.get(d)??[],[A,l]]);for(let A of t)r0(A,A.map((d,l)=>l),L);for(let A=0;A<k4;A++){let d=A%2===0,l=d?n:i;for(let Z of d?t:[...t].reverse()){let P=$=>{let F=l.get($.id);return F?t0(F.map(([H1,e1])=>r.get(H1).cross+(d?1:-1)*e1*(C/2))):$.cross},_=new Map(Z.map($=>[$,P($)]));Z.sort(($,F)=>_.get($)-_.get(F)),r0(Z,Z.map($=>_.get($)),L)}}return r}var d2=(V,H=20)=>Math.round(V/H)*H;var v5=14,P4=12,p2=(V,[H,C],L)=>[V==="on_error"?H:H+L.main/2,C+N2[V]*L.cross];function a0(V,H,C){let L=new Map,M=new Map;for(let e of V)M.set(e.to,[...M.get(e.to)??[],e]);for(let[e,r]of M){let[t,o]=H.get(e),a=C.cross/2-P4,n=r.map(A=>{let d=p2(A.port,H.get(A.from),C),l=d[0]<t-C.main/2,Z=l&&A.port!=="on_error"&&Math.abs(d[1]-o)<=a;return{edge:A,straight:Z,at:l?d[1]-o:1/0}});n.sort((A,d)=>A.at-d.at);let i=B4(n,a);n.forEach(({edge:A},d)=>{L.set(A,o+i[d])})}return L}function B4(V,H){let C=V.length,L=V.findIndex(({straight:r})=>r);if(L<0)return i0(C,H);let M=V.map(()=>0);M[L]=V[L].at;for(let r=L+1;r<C;r++){let t=M[r-1]+v5,{straight:o,at:a}=V[r];M[r]=o?Math.max(t,a):t}for(let r=L-1;r>=0;r--)M[r]=M[r+1]-v5;return M[0]>=-H&&M[C-1]<=H?M:i0(C,H)}function i0(V,H){let C=V>1?Math.min(v5,2*H/(V-1)):0;return Array.from({length:V},(L,M)=>(M-(V-1)/2)*C)}var a1={node:5e3,edge:400,label:150,outside:.6,same:800,close:80},z1=class{constructor(H,C,L,M){let[e,r]=[C.main/2,C.cross/2],t=M.map(([i])=>i),o=M.map(([,i])=>i);for(let[i,A]of H)for(let d=0;d<3;d++){let l=e+18+d*14;t.push(i-l,i+l);let Z=r+12+d*14;o.push(A-Z,A+Z)}this.mains=A0(t),this.crosses=A0(o),this.width=this.mains.length;let a=this.width*this.crosses.length;this.along=new Float64Array(a),this.across=new Float64Array(a),this.alongBy=new Int16Array(a),this.acrossBy=new Int16Array(a),this.best=new Float64Array(a*4).fill(1/0),this.from=new Int32Array(a*4);let n=H.map(([,i])=>i);this._addLengths(Math.min(...n),Math.max(...n));for(let[i,A]of H){let d=[i-e-18+2,i+e+18-2,A-r-12+2,A+r+12-2];this._charge(d,a1.edge,a1.edge);let l=[i-e,i+e,A-r,A+r];this._charge(l,a1.node,a1.node)}for(let i of L)this._charge(i,a1.label,a1.label);this._empty={along:this.along.slice(),across:this.across.slice()}}index([H,C]){return U1(this.crosses,C-.01)*this.width+U1(this.mains,H-.01)}spot(H){let C=H%this.width;return[this.mains[C],this.crosses[(H-C)/this.width]]}clear(){this.along.set(this._empty.along),this.across.set(this._empty.across),this.alongBy.fill(0),this.acrossBy.fill(0)}take(H,C){for(let L=1;L<H.length;L++){let M=Math.min(H[L-1],H[L]),e=Math.abs(H[L]-H[L-1])===1,r=e?this.alongBy:this.acrossBy,t=e?this.along:this.across,o=r[M];r[M]=o===0||o===C?C:-1;let a=e?this.crosses:this.mains,n=e?this.width:1,i=e?Math.floor(M/this.width):M%this.width;for(let A of[-1,1])for(let d=i+A;Math.abs((a[d]??1/0)-a[i])<8;d+=A)t[M+(d-i)*n]+=a1.close}}static shared(H,C){return H===0||H===C?0:a1.same}_addLengths(H,C){let{mains:L,crosses:M,width:e}=this;for(let r=0;r<M.length;r++){let o=M[r]<H||M[r]>C?1+a1.outside:1;for(let a=0;a<e;a++){let n=r*e+a;this.along[n]=((L[a+1]??1/0)-L[a])*o,this.across[n]=(M[r+1]??1/0)-M[r]}}}_charge([H,C,L,M],e,r){let{mains:t,crosses:o,width:a}=this,[n,i]=[U1(t,H),U1(t,C)],[A,d]=[U1(o,L),U1(o,M)];for(let l=A;l<d;l++)for(let Z=Math.max(0,n-1);Z<i;Z++)this.along[l*a+Z]+=e;for(let l=Math.max(0,A-1);l<d;l++)for(let Z=n;Z<i;Z++)this.across[l*a+Z]+=r}};function A0(V){return V.sort((H,C)=>H-C),V.filter((H,C)=>!C||H-V[C-1]>.01)}function U1(V,H){let[C,L]=[0,V.length];for(;C<L;){let M=Math.floor((C+L)/2);V[M]<H?C=M+1:L=M}return C}var m2={corner:60,crossing:90,touch:400},_4=1.2,B1=0,u5=1;function n0(V,H,C,L,M){let{width:e,mains:r,crosses:t,along:o,across:a,alongBy:n,acrossBy:i}=V,{best:A,from:d}=V,l=[1,e,-1,-e],Z=[H*4+C],[P,_]=[L%e,Math.floor(L/e)],$=c=>Math.abs(r[c%e]-r[P])+Math.abs(t[Math.floor(c/e)]-t[_]),F=new Z5,H1=H*4+C;A[H1]=0,d[H1]=-1,F.push(H1,0);let e1=c=>c!==0&&c!==M,u=(c,E,D)=>{let R1=c%e?n[c-1]:0,G=c>=e?i[c-e]:0,Y1=Number(e1(R1))+Number(e1(n[c])),n1=Number(e1(G))+Number(e1(i[c]));if(!Y1&&!n1)return 0;if(E!==D)return m2.touch;let X1=D%2===B1?n1:Y1;return X1===2?m2.crossing:X1?m2.touch:0},S=(c,E,D,R1)=>{E>=A[c]-.001||(A[c]===1/0&&Z.push(c),A[c]=E,d[c]=D,F.push(c,E+R1*_4))},U={points:[H,L],cost:1/0};for(let c=F.pop();c!==void 0;c=F.pop()){let E=Math.floor(c/4),D=c%4;if(E===L&&D===B1){U={points:T4(c,d),cost:A[c]};break}let R1=A[c];for(let G=0;G<4;G++){if((G+2)%4===D)continue;let Y1=E%e;if(G===0&&Y1===e-1||G===2&&!Y1)continue;let n1=E+l[G];if(n1<0||n1>=o.length)continue;let X1=Math.min(E,n1),k5=G%2===B1,L4=R1+(k5?o:a)[X1]+z1.shared((k5?n:i)[X1],M)+(D===G?0:m2.corner)+u(E,D,G);S(n1*4+G,L4,c,$(n1))}E===L&&D%2===u5&&S(L*4+B1,R1+m2.corner+u(L,D,B1),c,0)}for(let c of Z)A[c]=1/0;return U}function T4(V,H){let C=[];for(let L=V;L>=0;L=H[L]){let M=Math.floor(L/4);C.at(-1)!==M&&C.push(M)}return C.reverse()}var Z5=class{constructor(){this._states=[];this._costs=[]}push(H,C){let[L,M]=[this._states,this._costs],e=L.length;for(;e;){let r=Math.floor((e-1)/2);if(M[r]<=C)break;L[e]=L[r],M[e]=M[r],e=r}L[e]=H,M[e]=C}pop(){let[H,C]=[this._states,this._costs],L=H[0],M=H.pop(),e=C.pop();if(M===void 0||e===void 0||!H.length)return L;let r=0;for(;;){let t=r*2+1;if(t>=H.length||(t+1<H.length&&C[t+1]<C[t]&&t++,C[t]>=e))break;H[r]=H[t],C[r]=C[t],r=t}return H[r]=M,C[r]=e,L}};var R4=2,F4=80;function d0(V,H,C,L){let M=a0(V,H,C),e=new Map,r=V.map(n=>{let i=p2(n.port,H.get(n.from),C),A=[H.get(n.to)[0]-C.main/2,M.get(n)],d=n.port==="on_error",l=`${n.from} ${n.port}`;return e.has(l)||e.set(l,e.size+1),{edge:n,start:i,end:A,out:d?[i[0],i[1]+18]:[i[0]+18,i[1]],into:[A[0]-18,A[1]],direction:d?u5:B1,by:e.get(l),order:Math.abs(A[0]-i[0])+Math.abs(A[1]-i[1])*2+(n.back||A[0]<i[0]?1e6:0)}}),t=new z1([...H.values()],C,L,r.flatMap(({out:n,into:i})=>[n,i])),o=new Map,a=({out:n,into:i,direction:A,by:d})=>n0(t,t.index(n),A,t.index(i),d);for(let n of[...r].sort((i,A)=>i.order-A.order)){let i=a(n);o.set(n.edge,i),t.take(i.points,n.by)}for(let n=0;n<R4&&r.length<=F4;n++)for(let i of r){t.clear();for(let A of r)A!==i&&t.take(o.get(A.edge).points,A.by);o.set(i.edge,a(i))}return r.map(({edge:n,start:i,end:A,by:d})=>{let l=o.get(n).points.map(Z=>t.spot(Z));return{edge:n,by:d,corners:E4([i,...l,A])}})}var E4=V=>V.filter((H,C)=>{let[L,M]=[V[C-1],V[C+1]];return!L||!M?!0:!(W2(L[0],H[0])&&W2(H[0],M[0])||W2(L[1],H[1])&&W2(H[1],M[1]))}),W2=(V,H)=>Math.abs(V-H)<.01;function l0(V,H){let{points:C}=V,L=C.length-1,M=C.slice(1).map((r,t)=>{let o=C[t];return{from:o,to:r,over:o.y===r.y?$4(V,o,r,H):[]}}),e=`M ${_1(C[0])}`;return M.forEach(({from:r,to:t,over:o},a)=>{let n=t.x>r.x?5:-5;for(let d of o)e+=` L ${_1({x:d-n,y:t.y})}`,e+=` A 5 5 0 0 ${n>0?1:0} ${_1({x:d+n,y:t.y})}`;let i=M[a+1];if(!i){e+=` L ${_1(C[L])}`;return}let A=Math.min(8,S5(r,t)/2,S5(t,i.to)/2,...o.map(d=>Math.abs(t.x-d)-5),...i.over.map(d=>Math.abs(t.x-d)-5));e+=` L ${_1(p0(t,r,A))}`,e+=` Q ${_1(t)} ${_1(p0(t,i.to,A))}`}),e}function $4(V,H,C,L){let M=C.x>H.x,[e,r]=M?[H.x,C.x]:[C.x,H.x],t=new Set;for(let{points:a,by:n}of L)if(n!==V.by)for(let i=1;i<a.length;i++){let[A,d]=[a[i-1],a[i]],l=A.x===d.x,Z=A.x<e+5+1||A.x>r-5-1;!l||Z||Math.min(A.y,d.y)<H.y&&Math.max(A.y,d.y)>H.y&&t.add(A.x)}let o=-1/0;return[...t].sort((a,n)=>M?a-n:n-a).filter(a=>Math.abs(a-o)<10?!1:(o=a,!0))}var S5=(V,H)=>Math.abs(V.x-H.x)+Math.abs(V.y-H.y);function p0(V,H,C){let L=C/(S5(V,H)||1);return{x:V.x+(H.x-V.x)*L,y:V.y+(H.y-V.y)*L}}var m0=V=>Math.round(V*10)/10,_1=({x:V,y:H})=>`${m0(V)} ${m0(H)}`;var D4=110,I2={width:48,short:36,height:18},s0={right:76,down:72};function N4(V,H){let C=new Map;for(let L of Object.keys(V)){let M=H?.[L];if(!Array.isArray(M)||!M.slice(0,2).every(Number.isFinite)||M.length<2)return;C.set(L,{x:M[0],y:M[1]})}return C}function W4(V,H,C,L,M){let e=new Map;if(L){D2(V,H);for(let[r,{x:t,y:o}]of L)e.set(r,[t+C.main/2,o+C.cross/2])}else{let r=o0(V,H,C.cross,M),t=Math.min(...Object.keys(V).map(o=>r.get(o).cross));for(let{id:o,layer:a,cross:n}of r.values())e.set(o,[a*(C.main+D4)+C.main/2,d2(n-t)+C.cross/2])}return e}var I4=({x:V,y:H},C)=>C?{x:V+6,y:H+12}:{x:V+12,y:H-I2.height-2};function h5(V,H,C=!1,L=null){let M=Object.keys(V);if(!M.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}};let e=([u,S])=>C?{x:S,y:u}:{x:u,y:S},r=C?{main:H.height,cross:H.width}:{main:H.width,cross:H.height},t=M0(V),o=C?void 0:N4(V,L),a=W4(V,t,r,o,C?s0.down:s0.right),n=new Map(M.map(u=>[u,a.get(u)])),i=new Set(t.map(({from:u,port:S})=>`${u} ${S}`)),A=M.flatMap(u=>s1(V[u]).map(S=>{let U=e(p2(S,n.get(u),r)),c=I4(U,C!==(S==="on_error"));return{from:u,port:S,at:U,label:c}})),d=A.filter(({from:u,port:S})=>S!=="next"&&i.has(`${u} ${S}`)).map(({port:u,label:{x:S,y:U}})=>{let c=u==="on_error"?I2.short:I2.width,[E,D]=[S+c,U+I2.height];return C?[U,D,S,E]:[S,E,U,D]}),l=d0(t,n,r,d).map(({corners:u,by:S})=>({by:S,points:u.map(e)})),Z=[...n].map(([u,S])=>{let{x:U,y:c}=e(S);return[u,{x:U-H.width/2,y:c-H.height/2}]}),P=[...l.flatMap(({points:u})=>u),...Z.flatMap(([,{x:u,y:S}])=>[{x:u,y:S},{x:u+H.width,y:S+H.height}])],[_,$]=[P.map(({x:u})=>u),P.map(({y:u})=>u)],F={x:-Math.min(..._),y:-Math.min(...$)},H1=({x:u,y:S})=>({x:u+F.x,y:S+F.y}),e1=l.map(({by:u,points:S})=>({by:u,points:S.map(H1)}));return{width:Math.max(..._)+F.x,height:Math.max(...$)+F.y,nodes:new Map(Z.map(([u,S])=>[u,H1(S)])),links:t.map(({from:u,port:S,to:U},c)=>({from:u,port:S,to:U,path:l0(e1[c],e1)})),exits:A.map(u=>({...u,at:H1(u.at),label:H1(u.label)})),origin:F}}var x0="flow-panel-";function f5(V,H=[]){try{let C=localStorage.getItem(x0+V),L=C===null?H:JSON.parse(C);return Array.isArray(L)?L.map(String):H}catch{return H}}function g5(V,H){try{localStorage.setItem(x0+V,JSON.stringify(H))}catch{}}var U4=14;function z4(V){let H=20*V;for(;H<U4;)H*=2;return H}var v0={name:"grid",label:"grid",icon:m3,behind:!0,wide:!0,render:({drawing:{origin:V},view:{x:H,y:C,zoom:L}})=>{let M=z4(L),e=(r,t)=>r+t*L-M/2;return p`
      <div
        class="grid"
        style="background-size:${M}px ${M}px;
        background-position:${e(H,V.x)}px ${e(C,V.y)}px"
      ></div>
    `}};var R={width:230,height:84},T1=24,Z0=.2,G4=2,u0=(V,H,C)=>Math.min(C,Math.max(H,V));function c0(V,H,C,L,M){let{width:e,height:r}=V,t=Math.min((e-2*T1)/H.width,(r-2*T1)/H.height),o=u0(t,M?Z0:.85,1),a=(n,i,A,d,l)=>i*o<=n-2*T1?(n-i*o)/2:A?T1:n/2-(d+l)*o;return{x:a(e,H.width,!L,C.x,R.width/2),y:a(r,H.height,L,C.y,R.height/2),zoom:o}}function S0({x:V,y:H,zoom:C},L,{x:M,y:e}){let r=u0(C*L,Z0,G4),t=r/C;return{x:M-(M-V)*t,y:e-(e-H)*t,zoom:r}}var h0=({x:V,y:H,zoom:C},{width:L,height:M})=>({x:(L/2-V)/C,y:(M/2-H)/C}),f0=({zoom:V},{x:H,y:C},{width:L,height:M})=>({x:L/2-H*V,y:M/2-C*V,zoom:V});function g0({x:V,y:H,zoom:C},L,M){let e=(r,t,o)=>r<T1?T1-r:Math.min(0,o-T1-r-t*C);return{x:e(V+L.x*C,R.width,M.width),y:e(H+L.y*C,R.height,M.height)}}var U2=40,N=class extends h{constructor(){super(...arguments);this.language="en";this.nodes={};this.selected=[];this.narrow=!1}_at(C){let L=this._svg.getScreenCTM().inverse(),{x:M,y:e}=new DOMPoint(C.clientX,C.clientY).matrixTransform(L);return{x:M,y:e}}_down(C){if(C.pointerType==="mouse"&&C.button!==0)return;this._svg.setPointerCapture(C.pointerId);let L=this._at(C),M=h0(this.view,this.size),e=C.target instanceof Element&&C.target.matches(".frame");this._grip=e?{x:M.x-L.x,y:M.y-L.y}:{x:0,y:0},this._drag(C)}_drag(C){if(!this._grip)return;let{x:L,y:M}=this._at(C),e={x:L+this._grip.x,y:M+this._grip.y};this.dispatchEvent(new CustomEvent("center",{detail:e}))}_up(){this._grip=void 0}render(){let{drawing:C,view:L,size:M}=this;if(!C.width)return x;let e=[-U2,-U2,C.width+2*U2,C.height+2*U2];return p`
      <div
        class="card"
        title=${v(this.language,"minimap_help")}
        aria-hidden="true"
      >
        <svg
          viewBox=${e.join(" ")}
          @pointerdown=${this._down}
          @pointermove=${this._drag}
          @pointerup=${this._up}
          @pointercancel=${this._up}
        >
          ${C.links.map(({path:r})=>Y`<path d=${r}></path>`)}
          ${[...C.nodes].map(([r,t])=>this._node(r,t))}
          <rect
            class="frame"
            x=${-L.x/L.zoom}
            y=${-L.y/L.zoom}
            width=${M.width/L.zoom}
            height=${M.height/L.zoom}
          ></rect>
        </svg>
      </div>
    `}_node(C,{x:L,y:M}){let e=this.nodes[C];if(!e)return x;let{run:r}=this,t={node:!0,selected:this.selected.includes(C),quiet:r?!r.visits[C]:!e.enabled,failed:!!r&&n2(r,C)?.outcome==="error"};return Y`
      <rect class=${L1(t)} style="--tint:${y(e).color}"
        x=${L} y=${M} width=${R.width} height=${R.height} rx="12"></rect>`}};N.styles=[B,w`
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
    `],m([s()],N.prototype,"language",2),m([s({attribute:!1})],N.prototype,"nodes",2),m([s({attribute:!1})],N.prototype,"run",2),m([s({attribute:!1})],N.prototype,"selected",2),m([s({type:Boolean,reflect:!0})],N.prototype,"narrow",2),m([s({attribute:!1})],N.prototype,"drawing",2),m([s({attribute:!1})],N.prototype,"view",2),m([s({attribute:!1})],N.prototype,"size",2),m([o1("svg")],N.prototype,"_svg",2),N=m([O("flow-minimap")],N);var O0={name:"minimap",label:"minimap",icon:Z3,render:({hass:V,flow:H,run:C,selected:L,narrow:M,drawing:e,view:r,size:t,centerOn:o})=>{let a=n=>o(n.detail);return p`
      <flow-minimap
        .language=${V.language}
        .nodes=${H.nodes}
        .run=${C}
        .selected=${L}
        .narrow=${M}
        .drawing=${e}
        .view=${r}
        .size=${t}
        @center=${a}
      ></flow-minimap>
    `}};var z2=[v0,O0];var y0=({name:V,label:H,icon:C,wide:L})=>({label:H,icon:C,hidden:M=>!!L&&M.narrow,pressed:M=>M.shown.includes(V),run:M=>M.toggle(V)});var w0={label:"snap",icon:v3,pressed:V=>V.snapping,hidden:V=>V.narrow||!V.editing,run:V=>V.toggleSnap()};var b0={label:"zoom_fit",icon:n3,run:V=>V.fitAll()};var k0={label:"zoom_in",icon:P2,run:V=>V.zoomMiddle(1.25)};var P0={label:"zoom_out",icon:c3,run:V=>V.zoomMiddle(.8)};var B0=[[k0,P0,b0],[w0,...z2.map(y0)]];var _0=V=>H=>{H.stopPropagation(),V()},T0=({from:V,port:H,at:C},L,M,e)=>p`
  <button
    class=${L1({dot:!0,failed:H==="on_error",active:M})}
    data-from=${V}
    data-port=${H}
    style="left:${C.x}px;top:${C.y}px"
    title=${L}
    aria-label=${L}
    @click=${_0(e)}
  ></button>
`,R0=({x:V,y:H},C,L)=>p`
  <button
    class="remove round card"
    style="left:${V}px;top:${H}px"
    title=${C}
    aria-label=${C}
    @click=${_0(L)}
  >
    ${f(d1)}
  </button>
`;var M1=V=>({x:V.clientX,y:V.clientY});var F0=(V,H)=>{let C=H.target instanceof Element&&H.target.closest(".dot");if(!C)return;let{from:L,port:M}=C.dataset;return V.from=V.drawing.exits.find(r=>r.from===L&&r.port===M),V.pointer=void 0,{move(r){V.pointer=V.inside(r)},end(r){V.pointer&&V.connect(r&&V.nodeUnder(r))},stop:()=>{V.from=V.pointer=void 0}}};var E0=(V,H)=>{let C=V.nodeAt(H.target);if(!V.editing||V.narrow||V.from||!C)return;let L=M1(H),M=V.selected.includes(C)?V.selected:[C],e=t=>{let{nodes:o,origin:a}=V.drawing,{x:n,y:i}=o.get(t);return{x:n-a.x,y:i-a.y}},r=new Map(M.map(t=>[t,e(t)]));return{move(t){let{zoom:o}=V.view,{x:a,y:n}=r.get(C),i=V.snapping?20:1,A={x:d2(a+(t.x-L.x)/o,i)-a,y:d2(n+(t.y-L.y)/o,i)-n},d=e(C);if(d.x===a+A.x&&d.y===n+A.y)return;let l=M.map(Z=>{let P=r.get(Z);return[Z,[P.x+A.x,P.y+A.y]]});V.tell("nodes-moved",Object.fromEntries(l))}}};var G2=V=>({move:(H,C)=>V.pan(H.x-C.x,H.y-C.y)});var $0=(V,H)=>{if(!V.editing||!H.shiftKey||V.nodeAt(H.target))return;let C=V.inside(M1(H)),L=()=>{V.box=void 0};return{move(M){V.box={from:C,to:V.inside(M)}},end(M){let{box:e}=V;L(),M&&e&&V.tell("node-selected",Q4(V.drawing.nodes,e))},stop:L}};function Q4(V,{from:H,to:C}){let L=(M,e,r,t)=>M<Math.max(r,t)&&M+e>Math.min(r,t);return[...V].filter(([,{x:M,y:e}])=>L(M,R.width,H.x,C.x)&&L(e,R.height,H.y,C.y)).map(([M])=>M)}var D0=[F0,E0,$0,G2];var N0=V=>({move(H,C,L){if(!L)return;let M=e=>Math.hypot(e.x-L.x,e.y-L.y)||1;V.pan((H.x-C.x)/2,(H.y-C.y)/2),V.zoomAt(M(H)/M(C),{x:(H.x+L.x)/2,y:(H.y+L.y)/2})}});var W0=Y`
  <defs>
    ${["","-taken","-failed"].map(V=>Y`
        <marker id="arrow${V}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${V}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function I0({port:V,taken:H,path:C},L){let M=V==="on_error";return Y`
    <path class=${["link",H&&"taken",M&&"failed",L&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end="url(#arrow${M?"-failed":H?"-taken":""})"></path>`}var U0=({from:V,port:H,to:C,path:L},M)=>Y`
  <path class="grip" d=${L}
    @click=${e=>M(e,{from:V,port:H,to:C})}></path>`;function z0(V,H,C){if(!V||!H)return x;let{x:L,y:M}=V.at,r=C!==(V.port==="on_error")?`V ${(M+H.y)/2} H ${H.x} V ${H.y}`:`H ${(L+H.x)/2} V ${H.y} H ${H.x}`;return Y`<path class="link chosen" d="M ${L} ${M} ${r}"></path>`}function G0(V){let H=document.createElementNS("http://www.w3.org/2000/svg","path");return H.setAttribute("d",V),H.getPointAtLength(H.getTotalLength()/2)}function Q0(V,{id:H,node:C,place:L,run:M,selected:e,refused:r,click:t,focus:o}){let a=y(C),n=M?.visits[H]??0,i=M?n2(M,H)?.outcome:void 0,A=M?$2(V,H,C,M):A2(V,C);return p`
    <button
      class=${L1({node:!0,card:!0,[`is-${i}`]:!!i,unreached:!!M&&!n,disabled:!C.enabled,selected:e,refused:r})}
      data-id=${H}
      style="left:${L.x}px;top:${L.y}px;--tint:${a.color}"
      aria-pressed=${e?"true":"false"}
      title=${A}
      @click=${t}
      @focus=${o}
    >
      <span class="kind"
        >${f(a.icon,v(V.language,a.label))}</span
      >
      <span class="words">
        <span class="title">${z(H,C)}</span>
        <span class="line">
          ${!M&&!C.enabled?v(V.language,"disabled"):A}
        </span>
      </span>
      ${i?p`
              <span class="badge outcome-${i}">
                ${f(N1[i])}
                ${n>1?p`<span class="count">${n}×</span>`:x}
              </span>
            `:x}
    </button>
  `}var K0=w`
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
    width: ${R.width}px;
    height: ${R.height}px;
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
  .zoom {
    position: absolute;
    right: 12px;
    bottom: 12px;
    display: flex;
    padding: 2px;
  }
`;var K4=5,j4=56,q4=60,Y4=({from:V,to:H})=>p`
  <div
    class="box"
    style="left:${Math.min(V.x,H.x)}px;top:${Math.min(V.y,H.y)}px;
    width:${Math.abs(V.x-H.x)}px;height:${Math.abs(V.y-H.y)}px"
  ></div>
`,b=class extends h{constructor(){super(...arguments);this.selected=[];this.narrow=!1;this.editing=!1;this.view={x:0,y:0,zoom:1};this.drawing=h5({},R);this.shown=f5("overlays");this.snapping=f5("snap",["on"]).length>0;this._size={width:0,height:0};this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>{let{width:C,height:L}=this._stage.getBoundingClientRect();this._size={width:C,height:L},this._untouched&&this._fit()});this._wheel=C=>{C.preventDefault(),C.ctrlKey||C.metaKey?this.zoomAt(Math.exp(-C.deltaY/200),M1(C)):this.pan(-C.deltaX,-C.deltaY)};this._choose=(C,L)=>{this._dragging||this.from||(C.stopPropagation(),this._link=L,this.updateComplete.then(()=>this._removeButton?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this.from=this.box=this._link=this._gesture=void 0),!C.has("flow")&&!C.has("narrow"))return;let L=C.get("flow"),M=L?.flow_id===this.flow.flow_id&&!C.has("narrow");if(M&&L.nodes===this.flow.nodes&&L.layout===this.flow.layout)return;let{origin:e}=this.drawing;if(this.drawing=h5(this.flow.nodes,R,this.narrow,this.flow.layout),this._untouched=!M||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!L?.layout)return;let{x:r,y:t,zoom:o}=this.view,a=this.drawing.origin;this.view={x:r+(e.x-a.x)*o,y:t+(e.y-a.y)*o,zoom:o}}get places(){let{nodes:C,origin:L}=this.drawing;return Object.fromEntries([...C].map(([M,{x:e,y:r}])=>[M,[Math.round(e-L.x),Math.round(r-L.y)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,L={}){return v(this.hass.language,C,L)}_fit(C=!1){let L=this._space,M=this.drawing;if(!L.width||!L.height||!M.width)return;let e=Object.keys(this.flow.nodes).find(a=>this._starts(a)),r=e&&M.nodes.get(e)||{x:0,y:0},t=C?{...L,height:L.height-q4}:L,o=c0(t,M,r,this.narrow,C);this.view={...o,y:o.y+L.top}}get _space(){let{width:C,height:L}=this._stage.getBoundingClientRect(),M=this.editing&&!this.narrow?j4:0;return{width:C,height:L-M,top:M}}fitAll(){this._fit(!0)}_starts(C){let L=this.flow.nodes[C];return!!(L&&y(L).starts)}zoomAt(C,L){let M=this._stage.getBoundingClientRect();this._untouched=!1,this.view=S0(this.view,C,{x:L.x-M.x,y:L.y-M.y})}zoomMiddle(C){let{x:L,y:M,width:e,height:r}=this._stage.getBoundingClientRect();this.zoomAt(C,{x:L+e/2,y:M+r/2})}pan(C,L){this._untouched=!1,this.view={...this.view,x:this.view.x+C,y:this.view.y+L}}toggle(C){let L=this.shown.filter(M=>M!==C);this.shown=L.length<this.shown.length?L:[...L,C],g5("overlays",this.shown)}toggleSnap(){this.snapping=!this.snapping,g5("snap",this.snapping?["on"]:[])}nodeAt(C){return(C instanceof Element?C.closest(".node"):null)?.dataset.id}nodeUnder({x:C,y:L}){return this.nodeAt(this.renderRoot.elementFromPoint(C,L))}inside({x:C,y:L}){let M=this._stage.getBoundingClientRect(),{view:e}=this;return{x:(C-M.x-e.x)/e.zoom,y:(L-M.y-e.y)/e.zoom}}connect(C){let L=this.from;this.from=this.pointer=void 0,!(!L||!C||C===L.from||this._starts(C))&&this.tell("connected",{from:L.from,port:L.port,to:C})}tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}_remove(){let C=this._link;this._link=void 0,C&&this.tell("disconnected",C)}_key(C){C.key==="Escape"&&(this.from=this._link=void 0),!(!this._link||C.key!=="Delete"&&C.key!=="Backspace")&&(C.preventDefault(),this._remove())}_down(C){if(!(C.pointerType==="mouse"&&C.button!==0)){if(this._pointers.set(C.pointerId,M1(C)),this._pointers.size>1){this._gesture?.stop?.(),this.from=this.pointer=void 0,this._gesture=N0(this);return}this._pressed=M1(C),this._dragging=!1;for(let L of D0)if(this._gesture=L(this,C))break;this.from&&(this._link=void 0)}}_drag(C){let L=this._pointers.get(C.pointerId);if(!L)return;let M=M1(C);if(!this._dragging&&this._pressed){if(Math.hypot(M.x-this._pressed.x,M.y-this._pressed.y)<K4)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}this._pointers.set(C.pointerId,M);let e=[...this._pointers].find(([r])=>r!==C.pointerId)?.[1];this._gesture?.move(M,L,e)}_up(C){this._pointers.delete(C.pointerId)&&(this._gesture?.end?.(C.type==="pointerup"?M1(C):void 0),this._gesture=this._pointers.size?G2(this,C):void 0)}_clickEmpty(C){this._click(C)}_stopConnecting(){this.from=void 0}_click(C,L){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this.from){this.connect(L);return}if(L&&this.editing&&(C.shiftKey||C.ctrlKey||C.metaKey)){let M=this.selected.filter(r=>r!==L),e=M.length===this.selected.length;this.tell("node-selected",e?[...M,L]:M);return}this.tell("node-selected",L?[L]:[])}show(C){let L=this.drawing.nodes.get(C);if(!L||this._pointers.size)return;this._stage.scrollTo(0,0);let M=this._space,{x:e,y:r}=g0({...this.view,y:this.view.y-M.top},L,M);(e||r)&&this.pan(e,r)}render(){let{x:C,y:L,zoom:M}=this.view,e=this.drawing,r=new Set(this.run?.links.map(d=>d.join(" "))),t=e.links.map(d=>({...d,taken:r.has(`${d.from} ${d.port} ${d.to}`)}));t.sort((d,l)=>Number(d.taken)-Number(l.taken));let o=new Set(e.links.map(d=>`${d.from} ${d.port}`)),a=e.exits.filter(({from:d,port:l})=>l!=="next"&&(o.has(`${d} ${l}`)||this.editing&&l!=="on_error")),n=d=>d.from===this._link?.from&&d.port===this._link.port&&d.to===this._link.to,i=t.find(n),A=i&&G0(i.path);return p`
      <div
        class=${L1({stage:!0,traced:!!this.run,connecting:!!this.from})}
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
          style="transform: translate(${C}px, ${L}px) scale(${M})"
        >
          <svg
            class="links"
            width=${e.width}
            height=${e.height}
            aria-hidden="true"
          >
            ${W0} ${t.map(d=>I0(d,d===i))}
            ${this.editing?t.map(d=>U0(d,this._choose)):x}
            ${z0(this.from,this.pointer,this.narrow)}
          </svg>
          ${a.map(({label:d,port:l,from:Z})=>p`
              <span class="label" style="left:${d.x}px;top:${d.y}px">
                ${this._text(a2(this.flow.nodes[Z],l))}
              </span>
            `)}
          ${Q3(e.nodes,([d])=>d,([d,l])=>this._node(d,l))}
          ${this.editing?e.exits.map(d=>this._dot(d)):x}
          ${i&&A?R0(A,this._text("disconnect",{name:this._name(i.to)}),()=>this._remove()):x}
          ${this.box?Y4(this.box):x}
        </div>
      </div>
      ${this.editing&&!e.nodes.size?p`<div class="hint words card" role="status">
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
                  ${f(d1)}
                </button>
              </div>
            `:x}
      ${this._overlays(!1)}
      <flow-actions
        class="zoom card"
        .language=${this.hass.language}
        .groups=${B0}
        .context=${this}
      ></flow-actions>
    `}_overlays(C){return z2.filter(L=>this.shown.includes(L.name)&&!!L.behind===C&&!(L.wide&&this.narrow)).map(L=>L.render(this._overlayContext))}get _overlayContext(){let{hass:C,flow:L,run:M,selected:e,narrow:r,drawing:t,view:o}=this;return{hass:C,flow:L,run:M,selected:e,narrow:r,drawing:t,view:o,size:this._size,centerOn:a=>{this._untouched=!1,this.view=f0(this.view,a,this._size)}}}_name(C){return z(C,this.flow.nodes[C])}_dot(C){let{from:L,port:M}=C,e=this._text("connect",{name:this._name(L),port:this._text(a2(this.flow.nodes[L],M))}),r=this.from?.from===L&&this.from.port===M;return T0(C,e,r,()=>{this._dragging=!1,this.from=C})}_node(C,L){let M=this.flow.nodes[C];return M?Q0(this.hass,{id:C,node:M,place:L,run:this.run,selected:this.selected.includes(C),refused:!!this.from&&(this._starts(C)||this.from?.from===C),click:e=>this._click(e,C),focus:()=>this.show(C)}):x}};b.styles=[B,K0],m([s({attribute:!1})],b.prototype,"hass",2),m([s({attribute:!1})],b.prototype,"flow",2),m([s({attribute:!1})],b.prototype,"run",2),m([s({attribute:!1})],b.prototype,"selected",2),m([s({type:Boolean,reflect:!0})],b.prototype,"narrow",2),m([s({type:Boolean,reflect:!0})],b.prototype,"editing",2),m([g()],b.prototype,"from",2),m([g()],b.prototype,"pointer",2),m([g()],b.prototype,"box",2),m([g()],b.prototype,"view",2),m([g()],b.prototype,"shown",2),m([g()],b.prototype,"snapping",2),m([g()],b.prototype,"_size",2),m([g()],b.prototype,"_link",2),m([o1(".stage")],b.prototype,"_stage",2),m([o1(".remove")],b.prototype,"_removeButton",2),b=m([O("flow-canvas")],b);var x1=class extends h{constructor(){super(...arguments);this.cards=[];this.narrow=!1}render(){let{context:C}=this;return this.cards.map(L=>L.shows?.(C)??!0?L.render(C):x)}};x1.styles=[B,m1,W1],m([s({attribute:!1})],x1.prototype,"cards",2),m([s({attribute:!1,hasChanged:()=>!0})],x1.prototype,"context",2),m([s({type:Boolean,reflect:!0})],x1.prototype,"narrow",2),x1=m([O("flow-cards")],x1);var v1=V=>V.layout;function Q2(V,H){let C=V;for(let L=2;C in H;L++)C=`${V}_${L}`;return C}var K2=(V,H)=>({type:P1(V).type,enabled:V.enabled!==!1,links:H,config:V});var O5=(V,H)=>({...V,layout:{...V.layout,...H}});function Z1(V,H,C,L){let M=v1(V);if(!M)return V;let e=C==="x"?0:1,r=L(...H.map(o=>M[o][e])),t=H.map(o=>{let[a,n]=M[o];return[o,C==="x"?[r,n]:[a,r]]});return O5(V,Object.fromEntries(t))}var j0={label:"align_bottom",icon:C3,shortcuts:["ctrl+shift+arrowdown"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(Z1(H,C,"y",Math.max))};var q0={label:"align_left",icon:X5,shortcuts:["ctrl+shift+arrowleft"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(Z1(H,C,"x",Math.min))};var Y0={label:"align_right",icon:J5,shortcuts:["ctrl+shift+arrowright"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(Z1(H,C,"x",Math.max))};var X0={label:"align_top",icon:H3,shortcuts:["ctrl+shift+arrowup"],hidden:({narrow:V})=>V,enabled:({selected:V})=>V.length>1,run:({session:V,draft:H,selected:C})=>V.change(Z1(H,C,"y",Math.min))};var J0={label:"arrange",icon:p3,hidden:({narrow:V})=>V,enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:V=>V.arrange()};var G1={x:340,y:160};function X4(V,H){let{type:C,nameOf:L}=P1(V),M=V.alias??V[C],r=(typeof M=="string"&&M?M:L?.(V)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);return Q2(r||C,H)}function J4(V,H){let C=Object.values(v1(V)??{}),L=H&&v1(V)?.[H],[M,e]=L?[L[0]+G1.x,L[1]]:[Math.min(0,...C.map(t=>t[0])),Math.max(-G1.y,...C.map(t=>t[1]))+G1.y],r=e;for(;C.some(t=>Math.abs(t[0]-M)<240&&Math.abs(t[1]-r)<100);)r+=G1.y;return[M,r]}function C7(V,H,C){let L=X4(H,V.nodes),M=K2(P1(H).clean?.(H)??H,{}),e={...V.nodes,[L]:M},r=C===void 0?void 0:V.nodes[C],t;if(C!==void 0&&r&&!y(M).starts){t=C;let n=s1(r).slice(0,y(r).twoSided?2:1).find(i=>!r.links[i]?.length);n&&(e[C]={...r,links:{...r.links,[n]:[L]}})}let o=V.layout&&{...V.layout,[L]:J4(V,t)};return{flow:{...V,nodes:e,layout:o},id:L}}var C9=40;function Q1(V,H){let C={};for(let M of H){let e=V.nodes[M],r=Object.entries(e.links).map(([t,o])=>[t,o.filter(a=>H.includes(a))]);C[M]={...e,links:Object.fromEntries(r)}}let L=v1(V);return{nodes:C,places:L&&Object.fromEntries(H.map(M=>[M,L[M]]))}}function j2(V,H){let C={...V.nodes},L=new Map;for(let e of Object.keys(H.nodes)){let r=e in C?Q2(e.replace(/_\d+$/,""),C):e;L.set(e,r),C[r]=H.nodes[e]}for(let[e,r]of L){let t=Object.entries(H.nodes[e].links).map(([o,a])=>[o,a.map(n=>L.get(n))]);C[r]={...H.nodes[e],links:Object.fromEntries(t)}}let M=V.layout&&{...V.layout,...H9(V,H,L)};return{flow:{...V,nodes:C,layout:M},ids:[...L.values()]}}function H9(V,H,C){let L=new Set(Object.values(v1(V)??{}).map(String)),M=Object.keys(H.nodes).map((t,o)=>[t,H.places?.[t]??[0,o*G1.y]]),e=0,r=([t,o])=>[t+e,o+e];for(;M.some(([,t])=>L.has(String(r(t))));)e+=C9;return Object.fromEntries(M.map(([t,o])=>[C.get(t),r(o)]))}var y5,u1={get part(){return y5},set part(V){y5=V},get size(){return Object.keys(y5?.nodes??{}).length}};var H7={label:"copy",icon:o3,shortcuts:["ctrl+c"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){u1.part=Q1(H,C),V.set({})}};function w5(V,H){return Object.fromEntries(Object.entries(V).map(([C,L])=>{if(!Object.values(L.links).some(e=>e.some(r=>H.includes(r))))return[C,L];let M=Object.entries(L.links).map(([e,r])=>[e,r.filter(t=>!H.includes(t))]);return[C,{...L,links:Object.fromEntries(M)}]}))}var V7=(V,H)=>Object.entries(V.nodes).some(([C,L])=>Object.values(L.links).some(M=>H.includes(C)?M.length>0:M.some(e=>H.includes(e))));function L7(V,H){let C=w5(V.nodes,H);for(let L of H)C[L]={...C[L],links:{}};return{...V,nodes:C}}function c1(V,H){let C=L=>Object.fromEntries(Object.entries(L).filter(([M])=>!H.includes(M)));return{...V,nodes:w5(C(V.nodes),H),layout:V.layout&&C(V.layout)}}var M7={label:"cut",icon:i3,shortcuts:["ctrl+x"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){u1.part=Q1(H,C),V.change(c1(H,C))}};var e7={label:"disconnect_nodes",icon:x3,shortcuts:["ctrl+shift+d"],enabled:({draft:V,selected:H})=>V7(V,H),run:({session:V,draft:H,selected:C})=>V.change(L7(H,C))};var r7={label:"duplicate",icon:a3,shortcuts:["ctrl+d"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C,select:L}){let{flow:M,ids:e}=j2(H,Q1(H,C));V.change(M),L(e)}};var t7={label:"paste",icon:A3,shortcuts:["ctrl+v"],count:()=>u1.size,enabled:()=>u1.size>0,run({session:V,draft:H,select:C}){let{flow:L,ids:M}=j2(H,u1.part);V.change(L),C(M)}};var o7={label:"redo",icon:f3,shortcuts:["ctrl+shift+z","ctrl+y"],enabled:({session:V})=>V.canRedo,run:({session:V})=>V.redo()};var i7={label:"remove_node",icon:E1,shortcuts:["delete","backspace"],danger:!0,enabled:({selected:V})=>V.length>0,run:({session:V,draft:H,selected:C})=>V.change(c1(H,C))};var a7={label:"run_nodes",icon:$1,shortcuts:["ctrl+enter"],enabled:({draft:V,selected:H})=>H.length>0&&H.every(C=>y(V.nodes[C]).runs),async run({hass:V,session:H,draft:C,selected:L,notify:M,text:e}){let r=L.map(o=>{let{enabled:a,...n}=C.nodes[o].config;return n}),t=L.map(o=>z(o,C.nodes[o])).join(", ");H.set({error:void 0});try{await V.callWS({type:"execute_script",sequence:r}),M(e("run_nodes_done",{name:t}))}catch(o){H.set({error:e("run_nodes_failed",{name:t,error:k(o,V)})})}}};var A7={label:"select_all",icon:y3,shortcuts:["ctrl+a"],enabled:({draft:V})=>Object.keys(V.nodes).length>0,run:({draft:V,select:H})=>H(Object.keys(V.nodes))};function q2(V,H,C){let L=K2(C,{});for(let M of s1(L)){let e=V.nodes[H].links[M];e&&(L.links[M]=e)}return{...V,nodes:{...V.nodes,[H]:L}}}function n7({draft:V,selected:H}){let C=H.filter(L=>V.nodes[L].enabled).length;return C===H.length?"on":C?"both":"off"}var d7={label:V=>({on:"disable",off:"enable",both:"toggle"})[n7(V)],icon:V=>({on:L3,off:M3,both:P3})[n7(V)],shortcuts:["ctrl+e"],enabled:({selected:V})=>V.length>0,run({session:V,draft:H,selected:C}){let L=H;for(let M of C){let{enabled:e,...r}=L.nodes[M].config;L=q2(L,M,L.nodes[M].enabled?{...r,enabled:!1}:r)}V.change(L)}};var p7={label:"undo",icon:B3,shortcuts:["ctrl+z"],enabled:({session:V})=>V.canUndo,run:({session:V})=>V.undo()};var m7=[[p7,o7],[a7],[A7],[r7,H7,M7,t7],[e7,d7],[q0,Y0,X0,j0,J0],[i7]];var l7=["trigger","condition","action"],V9=60,L9=V=>new Promise(H=>{setTimeout(H,V)}),X=class extends h{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}async _prepare(){for(let C=0;C<V9&&this.isConnected;C++){let L=this._selector?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(!this.config&&L)return;if(L?.shadowRoot?.querySelector(`ha-automation-${this.kind}-row`)){let M=document.createElement("style");M.textContent=".buttons { display: none !important; }",L.shadowRoot.append(M),L.expandAll?.();return}await L9(50)}this._missing=!customElements.get("ha-selector")}_changed(C){C.stopPropagation();let L=C.detail.value??[];this.dispatchEvent(new CustomEvent("configs",{detail:L}))}render(){return this._missing?this.config?p`<p>${v(this.hass.language,"edit_no_settings")}</p>`:x:p`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${this._changed}
      ></ha-selector>
    `}};X.styles=w`
    :host {
      display: block;
    }
  `,m([s({attribute:!1})],X.prototype,"hass",2),m([s()],X.prototype,"kind",2),m([s({attribute:!1})],X.prototype,"config",2),m([s({type:Boolean})],X.prototype,"narrow",2),m([g()],X.prototype,"_missing",2),m([o1("ha-selector")],X.prototype,"_selector",2),X=m([O("flow-settings")],X);function Y2(V,H,C){let{session:L,select:M,text:e}=V;for(let r of H){let t=P1(r).refuses?.(r);if(L.set({error:t&&e("edit_tree",{name:t})}),t)return;let{flow:o,id:a}=C7(L.draft,r,C);L.change(o),C=a,M([a])}}function s7(V,H,C){let{session:L}=V,[M,...e]=C;if(!M){L.change(c1(L.draft,[H]));return}L.change(q2(L.draft,H,M),`settings ${H}`),e.length&&Y2(V,e,H)}var x7={render(V){let{hass:H,narrow:C,selected:L,text:M}=V,e=L.length===1?L[0]:void 0,r=t=>Y2(V,t.detail,e);return p`
      <section class="card add">
        <h2>${M("add_node")}</h2>
        <div class="kinds">
          ${l7.map(t=>p`
              <flow-settings
                .hass=${H}
                .kind=${t}
                .narrow=${C}
                @configs=${r}
              ></flow-settings>
            `)}
        </div>
        <div class="start">
          ${E2.map(({add:t,icon:o})=>t?p`
              <button class="plain" @click=${()=>Y2(V,[t.config],e)}>
                ${f(o)} ${M(t.label)}
              </button>
            `:x)}
        </div>
      </section>
    `}};var v7={shows:({session:V,running:H})=>V.rebuilt&&H,render:({text:V})=>p`<section class="card" role="status">${V("edit_busy")}</section>`};function X2(V,{from:H,port:C,to:L},M){let e=V.nodes[H],r=(e.links[C]??[]).filter(o=>o!==L),t={...e.links,[C]:M?[...r,L]:r};return{...V,nodes:{...V.nodes,[H]:{...e,links:t}}}}var Z7={shows:({selected:V})=>V.length===1,render(V){let{draft:H,session:C,selected:L,text:M}=V,e=L[0],r=H.nodes[e],t=s1(r).flatMap(a=>(r.links[a]??[]).map(n=>({from:e,port:a,to:n}))),o=()=>C.change(c1(H,[e]));return p`
      <section class="card">
        <h2>${z(e,r)}</h2>
        <h3>${M("connections")}</h3>
        ${t.length?t.map(a=>M9(V,a)):p`<p class="hint">${M("connections_none")}</p>`}
        <button class="plain remove" @click=${o}>
          ${f(E1)} ${M("remove_node")}
        </button>
      </section>
    `}};function M9({draft:V,session:H,text:C},L){let M=z(L.to,V.nodes[L.to]),e=C("disconnect",{name:M}),r=()=>H.change(X2(V,L,!1));return p`
    <div class="connection">
      <span class="hint"
        >${C(a2(V.nodes[L.from],L.port))}</span
      >
      <span>${M}</span>
      <button
        class="round"
        title=${e}
        aria-label=${e}
        @click=${r}
      >
        ${f(d1)}
      </button>
    </div>
  `}var u7=({session:V,flow:H,text:C})=>V.outdated(H)?C("edit_changed"):V.error,c7={shows:V=>!!u7(V),render:V=>p`<section class="card error" role="alert">
      ${u7(V)}
    </section>`};var S7={render:({narrow:V,text:H})=>p`
    <section class="card">
      <p class="hint">${H(V?"edit_help_phone":"edit_help")}</p>
    </section>
  `};var h7={shows:({session:V})=>V.leaving,render:({session:V,leave:H,text:C})=>{let L=()=>V.set({leaving:!1});return p`
      <section class="card" role="alert">
        <p>${C("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${H}>${C("edit_discard")}</button>
          <button class="main" @click=${L}>${C("edit_continue")}</button>
        </div>
      </section>
    `}};var f7={name:"alias",required:!0,selector:()=>({text:{}})};var g7={name:"description",selector:()=>({text:{multiline:!0}})};var K1=(V,H,C)=>({select:{mode:"dropdown",options:C.map(L=>({value:L,label:V(`${H}_${L}`)}))}}),J2=V=>({number:{min:1,max:V,mode:"box"}});var O7={name:"initial_state",usual:"last",more:!0,selector:V=>K1(V,"initial_state",["last","on","off"]),read:V=>V?"on":"off",write:V=>V==="on"};var e9=["silent","debug","info","warning","error","critical"],y7={name:"max_exceeded",usual:"warning",more:!0,selector:V=>K1(V,"max_exceeded",e9),read:V=>String(V).toLowerCase()};var w7={name:"max_steps",usual:1e3,more:!0,selector:()=>J2(1e5)};var b7={name:"max",usual:10,shows:V=>V.mode==="queued"||V.mode==="parallel",selector:()=>J2(100)};var k7={name:"mode",usual:"single",selector:V=>K1(V,"mode",["single","restart","queued","parallel"])};var P7={name:"trigger_variables",more:!0,selector:()=>({object:{}})};var C5=[f7,g7,k7,b7,O7,y7,w7,P7];var r9=new Map(C5.map(V=>[V.name,V]));function b5(V){let H={...V};for(let{name:C,usual:L,read:M}of C5)C in H?H[C]=M?M(H[C]):H[C]:L!==void 0&&(H[C]=L);return H}function B7(V,H){let C=b5(V),L={...V};for(let M of new Set([...Object.keys(C),...Object.keys(H)])){let e=H[M];if(e===C[M])continue;let{usual:r,write:t}=r9.get(M)??{};e==null||e===""||e===r?delete L[M]:L[M]=t?t(e):e}return L}function _7(V,H){let C=C5.filter(M=>M.shows?.(V)??!0),L=({name:M,required:e,selector:r})=>({name:M,selector:r(H),...e&&{required:e}});return[...C.filter(({more:M})=>!M).map(L),{name:"",type:"expandable",flatten:!0,title:H("property_more"),schema:C.filter(({more:M})=>M).map(L)}]}var T7=(V,H)=>V?H(`property_${V}`):"";var j1=class extends h{constructor(){super(...arguments);this.properties={};this._say=C=>v(this.hass.language,C);this._label=({name:C})=>T7(C,this._say)}_changed(C){C.stopPropagation();let L=B7(this.properties,C.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:L}))}render(){let C=b5(this.properties);return p`
      <ha-form
        .hass=${this.hass}
        .data=${C}
        .schema=${_7(C,this._say)}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>
    `}};m([s({attribute:!1})],j1.prototype,"hass",2),m([s({attribute:!1})],j1.prototype,"properties",2),j1=m([O("flow-properties")],j1);var R7={shows:({selected:V})=>!V.length,render(V){let{hass:H,draft:C,session:L,text:M}=V,e=({detail:r})=>{let t=String(r.alias??C.flow_id);L.change({...C,alias:t,properties:r},"properties")};return p`
      <section class="card properties">
        <h2>${M("properties")}</h2>
        <flow-properties
          .hass=${H}
          .properties=${C.properties}
          @properties=${e}
        ></flow-properties>
        ${L.deleting?o9(V):C.flow_id?t9(V):x}
      </section>
    `}},t9=({session:V,text:H})=>{let C=()=>V.set({deleting:!0});return p`
    <button class="plain remove" ?disabled=${V.saving} @click=${C}>
      ${f(E1)} ${H("delete_flow")}
    </button>
  `},o9=({flow:V,session:H,remove:C,text:L})=>{let M=()=>H.set({deleting:!1});return p`
    <div role="alert">
      <p>${L("delete_sure",{name:V.alias})}</p>
      <div class="start">
        <button class="plain" @click=${M}>${L("cancel")}</button>
        <button class="plain remove" @click=${C}>
          ${L("delete_yes")}
        </button>
      </div>
    </div>
  `};var F7=D1(class extends p1{constructor(){super(...arguments),this.key=x}render(V,H){return this.key=V,H}update(V,[H,C]){return H!==this.key&&(_2(V),this.key=H),C}});var S1=class extends h{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:L,...M}=this.config;return C?{alias:C,...M}:M}}}render(){return[this._name,...this.fields].map(({label:C,selector:L,value:M,change:e})=>{let r=t=>{t.stopPropagation();let o=[e(t.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:o}))};return p`
          <ha-selector
            .hass=${this.hass}
            .label=${v(this.hass.language,C)}
            .selector=${L}
            .value=${M}
            .required=${!1}
            @value-changed=${r}
          ></ha-selector>
        `})}};S1.styles=w`
    :host {
      display: block;
    }
  `,m([s({attribute:!1})],S1.prototype,"hass",2),m([s({attribute:!1})],S1.prototype,"config",2),m([s({attribute:!1})],S1.prototype,"fields",2),S1=m([O("flow-fields")],S1);var E7={shows:({selected:V})=>V.length===1,render(V){let H=V.selected[0];return F7(H,i9(V,H))}};function i9(V,H){let{hass:C,narrow:L,draft:M}=V,e=M.nodes[H],{editor:r}=y(e),t=o=>s7(V,H,o.detail);return typeof r=="function"?p`
      <section class="card">
        <flow-fields
          .hass=${C}
          .config=${e.config}
          .fields=${r(e.config)}
          @configs=${t}
        ></flow-fields>
      </section>
    `:p`
    <flow-settings
      .hass=${C}
      .kind=${r}
      .config=${e.config}
      .narrow=${L}
      @configs=${t}
    ></flow-settings>
  `}var $7={shows:({selected:V})=>V.length>1,render:({selected:V,text:H})=>p`
    <section class="card">
      <h2>${H("selected",{count:V.length})}</h2>
      <p class="hint">${H("selected_help")}</p>
    </section>
  `};var D7=[h7,c7,v7,E7,Z7,$7,R7,x7,S7];var H5=class{constructor(H){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.undone=[];this.version="";this.saved=!1;this.changed=H}get canUndo(){return this.history.length>0}get canRedo(){return this.undone.length>0}get rebuilt(){let[H,C]=[this.draft,this.original];return H?.nodes!==C?.nodes||H?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(H){return!this.saving&&H.nodes!==this.shown}create(H,C,L){this.shown=H.nodes,this.original=this.draft={...H,alias:C,layout:L,properties:{alias:C}},this.changed()}async open(H,C,L,M){try{let{flow_id:e}=C,r=await H.callWS({type:"flow/config",flow_id:e});if(M().nodes!==C.nodes)return;let t=Object.fromEntries(Object.entries(C.nodes).map(([a,n])=>[a,{...n,config:r.nodes[a]}]));this.version=r.version,this.shown=C.nodes;let{properties:o}=r;this.original=this.draft={...C,nodes:t,layout:L,properties:o}}catch(e){this.error=k(e,H)}this.changed()}close(H=!1){H&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.undone=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(H,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft]),this.undone=[],this.subject=C,this.error=void 0,this.draft=H,this.changed()}place(H){this.draft&&(this.draft={...this.draft,layout:H}),this.changed()}undo(){this._swap(this.history,this.undone)}redo(){this._swap(this.undone,this.history)}_swap(H,C){let L=H.pop();L&&(C.push(this.draft),this.draft=L,this.subject=this.error=void 0,this.changed())}set(H){Object.assign(this,H),this.changed()}async save(H,C){let L=this.draft;if(L.flow_id&&!this.dirty){this.close();return}if(!Object.values(L.nodes).some(t=>y(t).starts)){this.set({error:v(H.language,"new_flow_help")});return}let{flow_id:M,properties:e}=L,r={nodes:this._changedNodes(),properties:e,...C&&{layout:C}};return this.leaving=!1,this._send(H,"edit_failed",async()=>{if(!M)return(await H.callWS({type:"flow/create",...r})).flow_id;await H.callWS({type:"flow/save",flow_id:M,version:this.version,...r}),this.saved=!0})}async remove(H){let{flow_id:C}=this.draft;return this.deleting=!1,await this._send(H,"delete_failed",async()=>(await H.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}_changedNodes(){let H=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:L,config:M}])=>[C,M===H[C]?.config?{links:L}:{links:L,settings:M}]))}async _send(H,C,L){this.saving=!0,this.error=void 0,this.changed();try{return await L()}catch(M){this.saving=!1,this.error=v(H.language,C,{error:k(M,H)}),this.changed();return}}};function W(V,H=!1){history[H?"replaceState":"pushState"](null,"",V),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:H}}))}function N7(V,H){V.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))}var W7={label:"edit",icon:S3,run:V=>V.edit()};var I7=[[W7]];function q1(V,H=""){if(Array.isArray(V))return V.length?V.map(C=>{let L=q1(C,`${H}  `);return`${H}- ${L.trimStart()}`}).join(`
`):"[]";if(T(V)){let C=Object.entries(V);return C.length?C.map(([L,M])=>Array.isArray(M)&&M.length||T(M)&&Object.keys(M).length?`${H}${L}:
${q1(M,`${H}  `)}`:`${H}${L}: ${q1(M)}`.trimEnd()).join(`
`):"{}"}return V==null?"":typeof V=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(V)?JSON.stringify(V):V:String(V)}var A1=class extends h{constructor(){super(...arguments);this.nodeId=""}_text(C,L={}){return v(this.hass.language,C,L)}render(){let{nodeId:C,node:L,run:M}=this,e=M?.steps.filter(o=>o.node===C)??[],r=M?.visits[C]??0,t=Object.fromEntries(Object.entries(e.at(-1)?.details??{}).map(([o,a])=>[o||C,a]));return p`
      <section class="card">
        <h2>${z(C,L)}</h2>
        <p class="hint">
          ${this._text(y(L).label)}${L.enabled?"":` \xB7 ${this._text("disabled")}`}
          ${A2(this.hass,L)?p`· ${A2(this.hass,L)}`:x}
        </p>
        ${M?p`<p class="happened">${$2(this.hass,C,L,M)}</p>`:x}
        ${r>1?p`
                <p class="hint">
                  ${this._text("times",{count:r})}.
                  ${this._text("last_visits")}:
                </p>
                <ul>
                  ${e.slice(-5).reverse().map(o=>p`
                        <li>
                          ${Q(this.hass,o.started)} ·
                          ${x5(this.hass,L,o)}
                        </li>
                      `)}
                </ul>
              `:x}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${q1({[C]:L.config})}</pre>
          ${Object.keys(t).length?p`<h3>${this._text("measured")}</h3>
                  <pre>${q1(t)}</pre>`:x}
        </details>
      </section>
    `}};A1.styles=[B,m1,W1],m([s({attribute:!1})],A1.prototype,"hass",2),m([s({attribute:!1})],A1.prototype,"node",2),m([s({attribute:!1})],A1.prototype,"run",2),m([s({attribute:!1})],A1.prototype,"nodeId",2),A1=m([O("flow-details")],A1);var U7={shows:({node:V})=>V!==void 0,render:({hass:V,flow:H,runs:C,node:L})=>p`
    <flow-details
      .hass=${V}
      .nodeId=${L}
      .node=${H.nodes[L]}
      .run=${C.chosen}
    >
    </flow-details>
  `};var z7={shows:V=>!!V.error,render:V=>p`<section class="card error" role="alert">${V.error}</section>`};var J=class extends h{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,L={}){return v(this.hass.language,C,L)}_tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>y(this.flow.nodes[C]).starts)}_startChosen(C){this._start=C.target.value}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,L=this.hass.states[C.entity_id]?.state,M=this._starts;return p`
      <section class="card">
        <div class="start">
          ${M.length>1?p`
                  <select
                    aria-label=${this._text("start_from")}
                    @change=${this._startChosen}
                  >
                    ${M.map(e=>p`
                        <option value=${e} ?selected=${e===this._start}>
                          ${z(e,C.nodes[e])}
                        </option>
                      `)}
                  </select>
                `:x}
          <button
            class="main"
            ?disabled=${L==="unavailable"}
            @click=${this._go}
          >
            ${f($1)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
        ${this.runs.length?p`
                <div class="runs">
                  ${this.runs.map(e=>this._runRow(e))}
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
          >${f(N1[C.outcome])}</span
        >
        <span class="when">${Q(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${s5(this.hass,C)?p`· ${s5(this.hass,C)}`:x}
        </span>
        ${C.error?p`<span class="error">${k(C.error,this.hass)}</span>`:x}
      </button>
    `}};J.styles=[B,m1,W1],m([s({attribute:!1})],J.prototype,"hass",2),m([s({attribute:!1})],J.prototype,"flow",2),m([s({attribute:!1})],J.prototype,"runs",2),m([s({attribute:!1})],J.prototype,"chosen",2),m([s({type:Boolean})],J.prototype,"picked",2),m([g()],J.prototype,"_start",2),J=m([O("flow-runs")],J);var G7={render:V=>{let H=L=>V.runs.choose(L.detail),C=()=>V.runs.chooseLatest();return p`
      <flow-runs
        .hass=${V.hass}
        .flow=${V.flow}
        .runs=${V.runs.all}
        .chosen=${V.runs.chosen}
        .picked=${V.node!==void 0}
        @run-chosen=${H}
        @started=${C}
      ></flow-runs>
    `}};var Q7=[z7,U7,G7];var V5=class{constructor(H){this.all=[];this.choice="latest";this.flowId="";this.changed=H}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(H=>H.run_id===this.choice)}get running(){return this.all.some(H=>!H.finished)}choose(H){let C=H===this.all[0];this.choice=H===this.chosen?"none":C?"latest":H.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(H){this.flowId=H,this.all=[],this.chooseLatest()}start(H){this.hass=H,this.unsubscribe=H.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this._soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(H=>H()).catch(()=>{}),this.unsubscribe=void 0}async load(H=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let L=await H.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=L,this.changed()}catch{return}this.unsubscribe&&this.running&&this._soon(1e3)}}_soon(H=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},H)}};var K=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._selected=[];this._changes=0;this._session=new H5(()=>this._changes++);this._runs=new V5(()=>this._changes++);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,L={}){return v(this.hass.language,C,L)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let L=C.get("hass"),M=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(e=>e.config.entity_id??[])];return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||L.locale!==this.hass.locale||M.some(e=>L.states[e]!==this.hass.states[e])}willUpdate(C){let L=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._selected=[],L.close(),this.flow.flow_id||L.create(this.flow,this._text("new_flow"),this.narrow?null:{})),L.close(!0),this._runs.load(this.hass));let{nodes:M}=L.draft??this.flow,e=this._selected.filter(r=>M[r]);this._selected=L.draft?e:e.slice(0,1)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():W(this.base)}async _save(){let C=this.narrow?this._session.draft.layout:this._canvas.places,L=await this._session.save(this.hass,C);L&&W(`${this.base}/${encodeURIComponent(L)}`,!0)}async _delete(){await this._session.remove(this.hass)&&W(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _select(C){this._selected=C,await this.updateComplete,await this._canvas.updateComplete;let L=this._selected.at(-1);L&&this._canvas.show(L)}_link(C,L){this._session.change(X2(this._session.draft,C,L))}_editContext(C){return{hass:this.hass,session:this._session,draft:C,flow:this.flow,running:this._runs.running,narrow:this.narrow,selected:this._selected,select:L=>{this._select(L)},arrange:()=>{this._arrange()},leave:()=>this._leave(),remove:()=>{this._delete()},notify:L=>N7(this,L),text:(L,M)=>this._text(L,M)}}get _viewContext(){return{hass:this.hass,flow:this.flow,runs:this._runs,node:this._selected[0],error:this._session.error,edit:()=>this._edit()}}_nodeSelected(C){this._selected=C.detail}_nodesMoved({detail:C}){let{draft:L}=this._session;this._session.change(O5(L,C),`move ${Object.keys(C)}`)}_connected(C){this._link(C.detail,!0)}_disconnected(C){this._link(C.detail,!1)}_back(){W(this.base)}_toggle(C){let L=C.target.checked;this.hass.callService("flow",L?"turn_on":"turn_off",{},{entity_id:this.flow.entity_id})}render(){let{draft:C}=this._session,L=C&&this._editContext(C);return p`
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
            @connected=${this._connected}
            @disconnected=${this._disconnected}
          ></flow-canvas>
          ${L?p`
                  <div class="toolbar card">
                    <flow-actions
                      .language=${this.hass.language}
                      .groups=${m7}
                      .context=${L}
                      .disabled=${this._session.saving}
                    ></flow-actions>
                  </div>
                `:x}
        </div>
        <aside class=${C?"wide":""}>
          ${L?p`
                  <flow-cards
                    .cards=${D7}
                    .context=${L}
                    .narrow=${this.narrow}
                  >
                  </flow-cards>
                `:p`<flow-cards
                  .cards=${Q7}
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
        ${f(d1)}
      </button>
      <h1>${this._text("edit_title",{name:C.alias})}</h1>
      <button
        class="main"
        ?disabled=${L||this._session.outdated(this.flow)}
        @click=${this._save}
      >
        ${this._text("save")}
      </button>
    `}_viewHeader(){let C=this.flow,L=this.hass.states[C.entity_id]?.state;return p`
      <button
        class="round"
        title=${this._text("back")}
        aria-label=${this._text("back")}
        @click=${this._back}
      >
        ${f(b2)}
      </button>
      <h1>${C.alias}</h1>
      <flow-actions
        .language=${this.hass.language}
        .groups=${I7}
        .context=${this._viewContext}
      ></flow-actions>
      <label class="switch">
        <input
          type="checkbox"
          role="switch"
          .checked=${L==="on"}
          aria-checked=${L==="on"?"true":"false"}
          ?disabled=${L!=="on"&&L!=="off"}
          aria-label=${this._text("switch",{name:C.alias})}
          @change=${this._toggle}
        />
        <span class="track"></span>
      </label>
    `}};K.styles=[B,m1,w`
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
    `],m([s({attribute:!1})],K.prototype,"hass",2),m([s({attribute:!1})],K.prototype,"flow",2),m([s()],K.prototype,"base",2),m([s({type:Boolean,reflect:!0})],K.prototype,"narrow",2),m([g()],K.prototype,"_selected",2),m([g()],K.prototype,"_changes",2),m([o1("flow-canvas")],K.prototype,"_canvas",2),K=m([O("flow-view")],K);var h1={new:"-/new",import:"-/import"};var a9={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},K7=V=>V===`/${h1.new}`,j7={shows:({path:V,flow:H})=>K7(V)||!!H,render:({hass:V,base:H,narrow:C,path:L,flow:M})=>p`
    <flow-view
      .hass=${V}
      .flow=${K7(L)?a9:M}
      .base=${H}
      .narrow=${C}
    ></flow-view>
  `};var I=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,L={}){return v(this.hass.language,C,L)}shouldUpdate(C){return C.size===1&&C.has("hass")&&this.hasUpdated?C.get("hass").localize!==this.hass.localize:!0}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){this._error=k(C,this.hass)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let L=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let M={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:L.nodes,layout:null,last_run:null};this._preview={flow:M,yaml:L.yaml}}catch(L){this._chosen===C&&(this._error=k(L,this.hass))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});W(`${this.base}/${encodeURIComponent(C)}`)}catch(C){this._error=k(C,this.hass)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):W(this.base)}render(){return p`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${f(b2)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,L=this._search.trim().toLowerCase(),M=C?.filter(e=>e.name.toLowerCase().includes(L));return p`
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
                  ${M.length?p`<div class="card">
                          ${M.map(e=>this._row(e))}
                        </div>`:p`<p>${this._text("convert_nothing")}</p>`}
                `:p`<p>${this._text("convert_none")}</p>`:p`<p>${this._error?x:this._text("loading")}</p>`}
      </main>
    `}_searched(C){this._search=C.target.value}_row(C){let L=()=>this._choose(C);return p`
      <button class="row" ?disabled=${!!C.problem} @click=${L}>
        <span>${C.name}</span>
        ${C.problem?p`<small
                >${this._text("convert_cannot",{error:k(C.problem,this.hass)})}</small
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
    `}};I.styles=[B,w`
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
    `],m([s({attribute:!1})],I.prototype,"hass",2),m([s()],I.prototype,"base",2),m([s({type:Boolean,reflect:!0})],I.prototype,"narrow",2),m([g()],I.prototype,"_automations",2),m([g()],I.prototype,"_search",2),m([g()],I.prototype,"_chosen",2),m([g()],I.prototype,"_preview",2),m([g()],I.prototype,"_error",2),m([g()],I.prototype,"_busy",2),I=m([O("flow-import")],I);var q7={shows:({path:V})=>V===`/${h1.import}`,render:({hass:V,base:H,narrow:C})=>p`<flow-import
      .hass=${V}
      .base=${H}
      .narrow=${C}
    ></flow-import>`};var Y7={label:"convert",icon:s3,run:({base:V})=>W(`${V}/${h1.import}`)};var X7={label:"new_flow",icon:P2,run:({base:V})=>W(`${V}/${h1.new}`)};var J7={label:"reload",icon:g3,run:({hass:V})=>{V.callService("flow","reload")}};var C4=[[X7,Y7,J7]];var j=class extends h{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1}_text(C,L={}){return v(this.hass.language,C,L)}_menu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){return p`
      <header>
        <button class="round menu" aria-label="Menu" @click=${this._menu}>
          ${f(u3)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions
          .language=${this.hass.language}
          .groups=${C4}
          .context=${this}
        >
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return p`<p class="message">
        ${this._text("load_failed",{error:this.error})}
      </p>`;if(!this.data||this.searching)return p`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:L}=this.data;return p`
      ${this.gone?p`<p class="message">${this._text("gone")}</p>`:x}
      ${L.map(M=>p`
          <div class="card problem" role="alert">
            <span class="outcome-error">${f(w2)}</span>
            <div>
              <strong>${this._text("problem",{name:M.name})}</strong>
              <div>${k(M.error,this.hass)}</div>
            </div>
          </div>
        `)}
      ${C.length?p`<div class="card list">
              ${C.map(M=>this._row(M))}
            </div>`:p`
              <div class="empty">
                ${f(p5)}
                <h2>${this._text("no_flows")}</h2>
                <p>${this._text("no_flows_help")}</p>
              </div>
            `}
    `}_row(C){let L=`${this.base}/${encodeURIComponent(C.flow_id)}`,M=this.hass.states[C.entity_id]?.state,e=C.last_run,r=o=>{o.ctrlKey||o.metaKey||o.shiftKey||(o.preventDefault(),W(L))},t=o=>{let{checked:a}=o.target;this.hass.callService("flow",a?"turn_on":"turn_off",{},{entity_id:C.entity_id})};return p`
      <div class="row">
        <a href=${L} @click=${r}>
          <span class="outcome-${e?.outcome??"no"}">
            ${f(e?N1[e.outcome]:p5)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${M==="unavailable"?`${this._text("unavailable")} \xB7 `:x}
              ${e?`${this._text(`run_${e.outcome}`)} \xB7 ${Q(this.hass,e.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${f(e3)}
        </a>
        <label class="switch">
          <input
            type="checkbox"
            role="switch"
            .checked=${M==="on"}
            aria-checked=${M==="on"?"true":"false"}
            ?disabled=${M!=="on"&&M!=="off"}
            aria-label=${this._text("switch",{name:C.alias})}
            @change=${t}
          />
          <span class="track"></span>
        </label>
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
        padding: 12px 8px 12px 16px;
        color: inherit;
        text-decoration: none;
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
    `],m([s({attribute:!1})],j.prototype,"hass",2),m([s({attribute:!1})],j.prototype,"data",2),m([s()],j.prototype,"error",2),m([s()],j.prototype,"base",2),m([s({type:Boolean,reflect:!0})],j.prototype,"narrow",2),m([s({type:Boolean})],j.prototype,"searching",2),m([s({type:Boolean})],j.prototype,"gone",2),j=m([O("flow-list")],j);var H4={shows:()=>!0,render:({hass:V,data:H,error:C,base:L,narrow:M,searching:e,gone:r})=>p`
    <flow-list
      .hass=${V}
      .data=${H}
      .error=${C}
      .base=${L}
      .narrow=${M}
      .searching=${e}
      .gone=${r}
    ></flow-list>
  `};var V4=[q7,j7,H4];var C1=class extends h{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(L=>L()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){this._connect()}_connect(){let{connection:C}=this.hass,L=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(L,"flows_reloaded"),C.subscribeMessage(L,{type:"flow/subscribe"})],this.hass.loadBackendTranslation?.("exceptions"),this._load()}_changed(C,L){return C.states[L.entity_id]!==this.hass.states[L.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let L=C.get("hass");return!L||L.localize!==this.hass.localize||L.language!==this.hass.language||!this._data||this._data.flows.some(M=>this._changed(L,M))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),L=new Map(this._data?.flows.map(M=>[M.flow_id,M]));for(let M of C.flows){let e=L.get(M.flow_id);e&&JSON.stringify(e.nodes)===JSON.stringify(M.nodes)&&(M.nodes=e.nodes)}this._data=C,this._error=void 0}catch(C){this._error=k(C,this.hass)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(L=>L.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(this._gone=C)})}render(){let C=this._open,L={hass:this.hass,narrow:this.narrow,base:this._base,path:this.route?.path??"",flow:this._find(C),data:this._data,error:this._error,searching:!!C&&C!==this._gone,gone:!!C&&C===this._gone};return V4.find(M=>M.shows(L)).render(L)}};C1.styles=w`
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
  `,m([s({attribute:!1})],C1.prototype,"hass",2),m([s({type:Boolean,reflect:!0})],C1.prototype,"narrow",2),m([s({attribute:!1})],C1.prototype,"route",2),m([g()],C1.prototype,"_data",2),m([g()],C1.prototype,"_error",2),m([g()],C1.prototype,"_gone",2),C1=m([O("flow-panel")],C1);export{C1 as FlowPanel};
