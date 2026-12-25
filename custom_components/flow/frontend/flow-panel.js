// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var x7=Object.defineProperty;var v7=Object.getOwnPropertyDescriptor;var d=(H,V,C,L)=>{for(var M=L>1?void 0:L?v7(V,C):V,e=H.length-1,r;e>=0;e--)(r=H[e])&&(M=(L?r(V,C,M):r(M))||M);return L&&M&&x7(V,C,M),M};var J1=globalThis,C2=J1.ShadowRoot&&(J1.ShadyCSS===void 0||J1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,F2=Symbol(),r5=new WeakMap,R1=class{constructor(V,C,L){if(this._$cssResult$=!0,L!==F2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(C2&&V===void 0){let L=C!==void 0&&C.length===1;L&&(V=r5.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),L&&r5.set(C,V))}return V}toString(){return this.cssText}},t5=H=>new R1(typeof H=="string"?H:H+"",void 0,F2),O=(H,...V)=>{let C=H.length===1?H[0]:V.reduce((L,M,e)=>L+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+H[e+1],H[0]);return new R1(C,H,F2)},o5=(H,V)=>{if(C2)H.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let L=document.createElement("style"),M=J1.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=C.cssText,H.appendChild(L)}},E2=C2?H=>H:H=>H instanceof CSSStyleSheet?(V=>{let C="";for(let L of V.cssRules)C+=L.cssText;return t5(C)})(H):H;var{is:s7,defineProperty:Z7,getOwnPropertyDescriptor:u7,getOwnPropertyNames:c7,getOwnPropertySymbols:S7,getPrototypeOf:h7}=Object,H2=globalThis,i5=H2.trustedTypes,f7=i5?i5.emptyScript:"",g7=H2.reactiveElementPolyfillSupport,F1=(H,V)=>H,E1={toAttribute(H,V){switch(V){case Boolean:H=H?f7:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,V){let C=H;switch(V){case Boolean:C=H!==null;break;case Number:C=H===null?null:Number(H);break;case Object:case Array:try{C=JSON.parse(H)}catch{C=null}}return C}},V2=(H,V)=>!s7(H,V),a5={attribute:!0,type:String,converter:E1,reflect:!1,useDefault:!1,hasChanged:V2};Symbol.metadata??=Symbol("metadata"),H2.litPropertyMetadata??=new WeakMap;var j=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=a5){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(V,L,C);M!==void 0&&Z7(this.prototype,V,M)}}static getPropertyDescriptor(V,C,L){let{get:M,set:e}=u7(this.prototype,V)??{get(){return this[C]},set(r){this[C]=r}};return{get:M,set(r){let t=M?.call(this);e?.call(this,r),this.requestUpdate(V,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??a5}static _$Ei(){if(this.hasOwnProperty(F1("elementProperties")))return;let V=h7(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(F1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(F1("properties"))){let C=this.properties,L=[...c7(C),...S7(C)];for(let M of L)this.createProperty(M,C[M])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[L,M]of C)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[C,L]of this.elementProperties){let M=this._$Eu(C,L);M!==void 0&&this._$Eh.set(M,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let L=new Set(V.flat(1/0).reverse());for(let M of L)C.unshift(E2(M))}else V!==void 0&&C.push(E2(V));return C}static _$Eu(V,C){let L=C.attribute;return L===!1?void 0:typeof L=="string"?L:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let L of C.keys())this.hasOwnProperty(L)&&(V.set(L,this[L]),delete this[L]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o5(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,L){this._$AK(V,L)}_$ET(V,C){let L=this.constructor.elementProperties.get(V),M=this.constructor._$Eu(V,L);if(M!==void 0&&L.reflect===!0){let e=(L.converter?.toAttribute!==void 0?L.converter:E1).toAttribute(C,L.type);this._$Em=V,e==null?this.removeAttribute(M):this.setAttribute(M,e),this._$Em=null}}_$AK(V,C){let L=this.constructor,M=L._$Eh.get(V);if(M!==void 0&&this._$Em!==M){let e=L.getPropertyOptions(M),r=typeof e.converter=="function"?{fromAttribute:e.converter}:e.converter?.fromAttribute!==void 0?e.converter:E1;this._$Em=M;let t=r.fromAttribute(C,e.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(V,C,L,M=!1,e){if(V!==void 0){let r=this.constructor;if(M===!1&&(e=this[V]),L??=r.getPropertyOptions(V),!((L.hasChanged??V2)(e,C)||L.useDefault&&L.reflect&&e===this._$Ej?.get(V)&&!this.hasAttribute(r._$Eu(V,L))))return;this.C(V,C,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:L,reflect:M,wrapped:e},r){L&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,r??C??this[V]),e!==!0||r!==void 0)||(this._$AL.has(V)||(this.hasUpdated||L||(C=void 0),this._$AL.set(V,C)),M===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,e]of this._$Ep)this[M]=e;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,e]of L){let{wrapped:r}=e,t=this[M];r!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,e,t)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(C)):this._$EM()}catch(L){throw V=!1,this._$EM(),L}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[F1("elementProperties")]=new Map,j[F1("finalized")]=new Map,g7?.({ReactiveElement:j}),(H2.reactiveElementVersions??=[]).push("2.1.2");var $2=globalThis,A5=H=>H,L2=$2.trustedTypes,d5=L2?L2.createPolicy("lit-html",{createHTML:H=>H}):void 0,N2="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,W2="?"+q,O7=`<${W2}>`,l1=document,$1=()=>l1.createComment(""),N1=H=>H===null||typeof H!="object"&&typeof H!="function",I2=Array.isArray,v5=H=>I2(H)||typeof H?.[Symbol.iterator]=="function",D2=`[ 	
\f\r]`,D1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,n5=/-->/g,p5=/>/g,p1=RegExp(`>|${D2}(?:([^\\s"'>=/]+)(${D2}*=${D2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),m5=/'/g,l5=/"/g,s5=/^(?:script|style|textarea|title)$/i,U2=H=>(V,...C)=>({_$litType$:H,strings:V,values:C}),i=U2(1),J=U2(2),Z4=U2(3),W=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),x5=new WeakMap,m1=l1.createTreeWalker(l1,129);function Z5(H,V){if(!I2(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return d5!==void 0?d5.createHTML(V):V}var u5=(H,V)=>{let C=H.length-1,L=[],M,e=V===2?"<svg>":V===3?"<math>":"",r=D1;for(let t=0;t<C;t++){let o=H[t],A,p,a=-1,v=0;for(;v<o.length&&(r.lastIndex=v,p=r.exec(o),p!==null);)v=r.lastIndex,r===D1?p[1]==="!--"?r=n5:p[1]!==void 0?r=p5:p[2]!==void 0?(s5.test(p[2])&&(M=RegExp("</"+p[2],"g")),r=p1):p[3]!==void 0&&(r=p1):r===p1?p[0]===">"?(r=M??D1,a=-1):p[1]===void 0?a=-2:(a=r.lastIndex-p[2].length,A=p[1],r=p[3]===void 0?p1:p[3]==='"'?l5:m5):r===l5||r===m5?r=p1:r===n5||r===p5?r=D1:(r=p1,M=void 0);let n=r===p1&&H[t+1].startsWith("/>")?" ":"";e+=r===D1?o+O7:a>=0?(L.push(A),o.slice(0,a)+N2+o.slice(a)+q+n):o+q+(a===-2?t:n)}return[Z5(H,e+(H[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),L]},W1=class H{constructor({strings:V,_$litType$:C},L){let M;this.parts=[];let e=0,r=0,t=V.length-1,o=this.parts,[A,p]=u5(V,C);if(this.el=H.createElement(A,L),m1.currentNode=this.el.content,C===2||C===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(M=m1.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let a of M.getAttributeNames())if(a.endsWith(N2)){let v=p[r++],n=M.getAttribute(a).split(q),s=/([.?@])?(.*)/.exec(v);o.push({type:1,index:e,name:s[2],strings:n,ctor:s[1]==="."?e2:s[1]==="?"?r2:s[1]==="@"?t2:v1}),M.removeAttribute(a)}else a.startsWith(q)&&(o.push({type:6,index:e}),M.removeAttribute(a));if(s5.test(M.tagName)){let a=M.textContent.split(q),v=a.length-1;if(v>0){M.textContent=L2?L2.emptyScript:"";for(let n=0;n<v;n++)M.append(a[n],$1()),m1.nextNode(),o.push({type:2,index:++e});M.append(a[v],$1())}}}else if(M.nodeType===8)if(M.data===W2)o.push({type:2,index:e});else{let a=-1;for(;(a=M.data.indexOf(q,a+1))!==-1;)o.push({type:7,index:e}),a+=q.length-1}e++}}static createElement(V,C){let L=l1.createElement("template");return L.innerHTML=V,L}};function x1(H,V,C=H,L){if(V===W)return V;let M=L!==void 0?C._$Co?.[L]:C._$Cl,e=N1(V)?void 0:V._$litDirective$;return M?.constructor!==e&&(M?._$AO?.(!1),e===void 0?M=void 0:(M=new e(H),M._$AT(H,C,L)),L!==void 0?(C._$Co??=[])[L]=M:C._$Cl=M),M!==void 0&&(V=x1(H,M._$AS(H,V.values),M,L)),V}var M2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:L}=this._$AD,M=(V?.creationScope??l1).importNode(C,!0);m1.currentNode=M;let e=m1.nextNode(),r=0,t=0,o=L[0];for(;o!==void 0;){if(r===o.index){let A;o.type===2?A=new h1(e,e.nextSibling,this,V):o.type===1?A=new o.ctor(e,o.name,o.strings,this,V):o.type===6&&(A=new o2(e,this,V)),this._$AV.push(A),o=L[++t]}r!==o?.index&&(e=m1.nextNode(),r++)}return m1.currentNode=l1,M}p(V){let C=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(V,L,C),C+=L.strings.length-2):L._$AI(V[C])),C++}},h1=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,L,M){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=x1(this,V,C),N1(V)?V===m||V==null||V===""?(this._$AH!==m&&this._$AR(),this._$AH=m):V!==this._$AH&&V!==W&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):v5(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==m&&N1(this._$AH)?this._$AA.nextSibling.data=V:this.T(l1.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:L}=V,M=typeof L=="number"?this._$AC(V):(L.el===void 0&&(L.el=W1.createElement(Z5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(C);else{let e=new M2(M,this),r=e.u(this.options);e.p(C),this.T(r),this._$AH=e}}_$AC(V){let C=x5.get(V.strings);return C===void 0&&x5.set(V.strings,C=new W1(V)),C}k(V){I2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,L,M=0;for(let e of V)M===C.length?C.push(L=new H(this.O($1()),this.O($1()),this,this.options)):L=C[M],L._$AI(e),M++;M<C.length&&(this._$AR(L&&L._$AB.nextSibling,M),C.length=M)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let L=A5(V).nextSibling;A5(V).remove(),V=L}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},v1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,L,M,e){this.type=1,this._$AH=m,this._$AN=void 0,this.element=V,this.name=C,this._$AM=M,this.options=e,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=m}_$AI(V,C=this,L,M){let e=this.strings,r=!1;if(e===void 0)V=x1(this,V,C,0),r=!N1(V)||V!==this._$AH&&V!==W,r&&(this._$AH=V);else{let t=V,o,A;for(V=e[0],o=0;o<e.length-1;o++)A=x1(this,t[L+o],C,o),A===W&&(A=this._$AH[o]),r||=!N1(A)||A!==this._$AH[o],A===m?V=m:V!==m&&(V+=(A??"")+e[o+1]),this._$AH[o]=A}r&&!M&&this.j(V)}j(V){V===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},e2=class extends v1{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===m?void 0:V}},r2=class extends v1{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==m)}},t2=class extends v1{constructor(V,C,L,M,e){super(V,C,L,M,e),this.type=5}_$AI(V,C=this){if((V=x1(this,V,C,0)??m)===W)return;let L=this._$AH,M=V===m&&L!==m||V.capture!==L.capture||V.once!==L.once||V.passive!==L.passive,e=V!==m&&(L===m||M);M&&this.element.removeEventListener(this.name,this,L),e&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},o2=class{constructor(V,C,L){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(V){x1(this,V)}},c5={M:N2,P:q,A:W2,C:1,L:u5,R:M2,D:v5,V:x1,I:h1,H:v1,N:r2,U:t2,B:e2,F:o2},y7=$2.litHtmlPolyfillSupport;y7?.(W1,h1),($2.litHtmlVersions??=[]).push("3.3.3");var S5=(H,V,C)=>{let L=C?.renderBefore??V,M=L._$litPart$;if(M===void 0){let e=C?.renderBefore??null;L._$litPart$=M=new h1(V.insertBefore($1(),e),e,void 0,C??{})}return M._$AI(H),M};var G2=globalThis,Z=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=S5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};Z._$litElement$=!0,Z.finalized=!0,G2.litElementHydrateSupport?.({LitElement:Z});var w7=G2.litElementPolyfillSupport;w7?.({LitElement:Z});(G2.litElementVersions??=[]).push("4.2.2");var h=H=>(V,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(H,V)}):customElements.define(H,V)};var k7={attribute:!0,type:String,converter:E1,reflect:!1,hasChanged:V2},b7=(H=k7,V,C)=>{let{kind:L,metadata:M}=C,e=globalThis.litPropertyMetadata.get(M);if(e===void 0&&globalThis.litPropertyMetadata.set(M,e=new Map),L==="setter"&&((H=Object.create(H)).wrapped=!0),e.set(C.name,H),L==="accessor"){let{name:r}=C;return{set(t){let o=V.get.call(this);V.set.call(this,t),this.requestUpdate(r,o,H,!0,t)},init(t){return t!==void 0&&this.C(r,void 0,H,t),t}}}if(L==="setter"){let{name:r}=C;return function(t){let o=this[r];V.call(this,t),this.requestUpdate(r,o,H,!0,t)}}throw Error("Unsupported decorator location: "+L)};function x(H){return(V,C)=>typeof C=="object"?b7(H,V,C):((L,M,e)=>{let r=M.hasOwnProperty(e);return M.constructor.createProperty(e,L),r?Object.getOwnPropertyDescriptor(M,e):void 0})(H,V,C)}function f(H){return x({...H,state:!0,attribute:!1})}var s1=(H,V,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof V!="object"&&Object.defineProperty(H,V,C),C);function i2(H,V){return(C,L,M)=>{let e=r=>r.renderRoot?.querySelector(H)??null;if(V){let{get:r,set:t}=typeof L=="object"?C:M??(()=>{let o=Symbol();return{get(){return this[o]},set(A){this[o]=A}}})();return s1(C,L,{get(){let o=r.call(this);return o===void 0&&(o=e(this),(o!==null||this.hasUpdated)&&t.call(this,o)),o}})}return s1(C,L,{get(){return e(this)}})}}var z2={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",cancel:"Cancel",edit_title:"Editing {name}",edit_help:"Drag a node to move it. Drag from a dot to another node to connect them. Choose a line to remove it. Select more nodes with Shift, or drag a box with it.",edit_help_phone:"Tap a dot and then the node it leads to. Tap a line to remove it. Moving nodes works on a wide screen.",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose \u201CAdd trigger\u201D at \u201CAdd a node\u201D.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",connections:"Leads to",connections_none:"This node leads nowhere yet.",disconnect:"Remove the connection to {name}",port_next:"next",redo:"Redo",run_nodes:"Run the action now",run_nodes_done:"Done: {name}",run_nodes_failed:"{name} failed: {error}",select_all:"Select all",selected:"{count} nodes selected",selected_help:"Drag one to move them all. The buttons above the drawing work on all of them.",duplicate:"Duplicate",copy:"Copy",cut:"Cut",paste:"Paste",disconnect_nodes:"Remove all connections",enable:"Enable",disable:"Disable",toggle:"Switch enabled and disabled",align_left:"Align left",align_right:"Align right",align_top:"Align top",align_bottom:"Align bottom",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete"};var h5={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",cancel:"Annuleren",edit_title:"{name} bewerken",edit_help:"Sleep een node om hem te verplaatsen. Sleep van een bolletje naar een andere node om ze te verbinden. Kies een lijn om ze te verwijderen. Selecteer meer nodes met Shift, of trek er een kader mee.",edit_help_phone:"Tik op een bolletje en dan op de node die erna komt. Tik op een lijn om ze te verwijderen. Nodes verplaatsen kan op een breed scherm.",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies \u201CTrigger toevoegen\u201D bij \u201CNode toevoegen\u201D.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",connections:"Gaat naar",connections_none:"Deze node gaat nog nergens naartoe.",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder",redo:"Opnieuw",run_nodes:"Actie nu uitvoeren",run_nodes_done:"Uitgevoerd: {name}",run_nodes_failed:"{name} is mislukt: {error}",select_all:"Alles selecteren",selected:"{count} nodes geselecteerd",selected_help:"Versleep er een om ze allemaal te verplaatsen. De knoppen boven de tekening werken op allemaal.",duplicate:"Dupliceren",copy:"Kopi\xEBren",cut:"Knippen",paste:"Plakken",disconnect_nodes:"Alle verbindingen verwijderen",enable:"Inschakelen",disable:"Uitschakelen",toggle:"In- en uitgeschakeld omwisselen",align_left:"Links uitlijnen",align_right:"Rechts uitlijnen",align_top:"Boven uitlijnen",align_bottom:"Onder uitlijnen",key_ctrl:"Ctrl",key_shift:"Shift",key_alt:"Alt",key_enter:"Enter",key_delete:"Delete"};var P7={en:z2,nl:h5};function l(H,V,C={}){return(P7[(H??"en").split("-")[0]]??z2)[V].replace(/\{(\w+)\}/g,(M,e)=>String(C[e]??""))}var z=H=>H==null?[]:Array.isArray(H)?H:[H],b=H=>typeof H=="object"&&H!==null&&!Array.isArray(H),I=H=>String(H?.message??H);function a2(H,V){let C=H.states[String(V)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(V)}function Z1(H,V,C){let L=V?H.states[V]:void 0,M=String(C);if(!L)return M;if(typeof C=="string"&&H.formatEntityState)return H.formatEntityState(L,C);let e=L.attributes.unit_of_measurement;return e?`${M} ${String(e)}`:M}function D(H,V,C=!1){let L=new Date(V),M=H.locale?.time_zone==="server"?H.config.time_zone:void 0,e=H.locale?.time_format,r={timeZone:M,hour:"2-digit",minute:"2-digit",second:"2-digit"};(e==="12"||e==="24")&&(r.hourCycle=e==="12"?"h12":"h23");let t=o=>o.toLocaleDateString("en-CA",{timeZone:M});return C&&t(L)!==t(new Date)&&(r.day="numeric",r.month="short"),new Intl.DateTimeFormat(H.language,r).format(L)}function I1(H,V){let C=(o,A)=>new Intl.NumberFormat(H.language,{style:"unit",unit:A,unitDisplay:"short",maximumFractionDigits:o<10&&A==="second"?1:0}).format(o);if(V<60)return C(V,"second");let[L,M,e]=V<3600?["minute","second",60]:["hour","minute",3600],r=Math.floor(V%e/(e/60)),t=C(Math.floor(V/e),L);return r?`${t} ${C(r,M)}`:t}var A2=H=>H.finished?(Date.parse(H.finished)-Date.parse(H.started))/1e3:0;function f5(H){if(typeof H=="number")return H;if(typeof H=="string"){let L=H.split(":").map(Number);if(L.some(Number.isNaN)||L.length>3)return;if(L.length===1)return L[0];let[M=0,e=0,r=0]=L;return M*3600+e*60+r}if(!b(H))return;let V={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[L,M]of Object.entries(H)){let e=Number(M)*(V[L]??NaN);if(Number.isNaN(e))return;C+=e}return C}function U1(H,V,C){let L=[];return V!==void 0&&L.push(l(H.language,"above",{limit:String(V)})),C!==void 0&&L.push(l(H.language,"below",{limit:String(C)})),L.join(` ${l(H.language,"and")} `)}var d2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var g5="M4 22H2V2H4V22M22 7H6V10H22V7M16 14H6V17H16V14Z",O5="M20 2H22V22H20V2M2 10H18V7H2V10M8 17H18V14H8V17Z",y5="M22 22H2V20H22V22M10 2H7V18H10V2M17 8H14V18H17V8Z";var w5="M22 2V4H2V2H22M7 22H10V6H7V22M14 16H17V6H14V16Z";var n2="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var k5="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var b5="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z";var Q2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",P5="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var B5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var T5="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var C1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var _5="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var R5="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",F5="M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",E5="M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",D5="M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z";var f1="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var $5="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var N5="M7,2V13H10V22L17,10H13L17,2H7Z";var W5="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var I5="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var U5="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var G5="M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.43 19.12,14.63 17.79,15L19.25,16.44C20.88,15.61 22,13.95 22,12A5,5 0 0,0 17,7M16,11H13.81L15.81,13H16V11M2,4.27L5.11,7.38C3.29,8.12 2,9.91 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12C3.9,10.41 5.11,9.1 6.66,8.93L8.73,11H8V13H10.73L13,15.27V17H14.73L18.74,21L20,19.74L3.27,3L2,4.27Z";var z5="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var Q5="M19,13H5V11H19V13Z";var p2="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var K5="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var g1="M8,5.14V19.14L19,12.14L8,5.14Z";var m2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var j5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var q5="M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z";var X5="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var Y5="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var J5="M9,9H15V15H9M7,17H17V7H7M15,5H17V3H15M15,21H17V19H15M19,17H21V15H19M19,9H21V7H19M19,21A2,2 0 0,0 21,19H19M19,13H21V11H19M11,21H13V19H11M9,3H7V5H9M3,17H5V15H3M5,21V19H3A2,2 0 0,0 5,21M19,3V5H21A2,2 0 0,0 19,3M13,3H11V5H13M3,9H5V7H3M7,21H9V19H7M3,13H5V11H3M3,5H5V3A2,2 0 0,0 3,5Z";var K2="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var C3="M18,18H6V6H18V18Z",H3="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var V3="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var L3="M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z";var M3="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var e3="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var l2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},O1=H=>(...V)=>({_$litDirective$:H,values:V}),H1=class{constructor(V){}get _$AU(){return this._$AM._$AU}_$AT(V,C,L){this._$Ct=V,this._$AM=C,this._$Ci=L}_$AS(V,C){return this.update(V,C)}update(V,C){return this.render(...C)}};var V1=O1(class extends H1{constructor(H){if(super(H),H.type!==l2.ATTRIBUTE||H.name!=="class"||H.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(H){return" "+Object.keys(H).filter(V=>H[V]).join(" ")+" "}update(H,[V]){if(this.st===void 0){this.st=new Set,H.strings!==void 0&&(this.nt=new Set(H.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in V)V[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(V)}let C=H.element.classList;for(let L of this.st)L in V||(C.remove(L),this.st.delete(L));for(let L in V){let M=!!V[L];M===this.st.has(L)||this.nt?.has(L)||(M?(C.add(L),this.st.add(L)):(C.remove(L),this.st.delete(L)))}return W}});var u=(H,V)=>i`
  <svg class="icon" viewBox="0 0 24 24" role=${V?"img":"presentation"} aria-label=${V??""}>
    ${J`<path d=${H}></path>`}
  </svg>
`,y1={not_started:p2,queued:T5,running:j5,done:Q2,yes:Q2,no:_5,skipped:p2,stopped:H3,cancelled:p2,error:d2};var P=O`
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
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--line));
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
`,L1=O`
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
`,w1=O`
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
`;var j2=(H,V)=>typeof H=="function"?H(V):H;var B7="input, textarea, select, [contenteditable], [role=dialog], flow-settings, flow-fields, flow-properties";function o3(H,V){return[(V?H.metaKey:H.ctrlKey)&&"ctrl",H.shiftKey&&"shift",H.altKey&&"alt",H.key.toLowerCase()].filter(Boolean).join("+")}function i3(H,V,C){return H.flat().find(L=>L.shortcuts?.includes(C)&&!L.hidden?.(V)&&(L.enabled?.(V)??!0))}function a3(H,V){if(H.defaultPrevented)return!1;let C=H.composedPath();return C.some(L=>L instanceof Element&&L.matches(B7))||H.key.toLowerCase()==="c"&&String(getSelection())?!1:C[0]===document.body||C.includes(V)}var r3={ctrl:"key_ctrl",shift:"key_shift",alt:"key_alt",enter:"key_enter",delete:"key_delete"},t3={arrowleft:"\u2190",arrowright:"\u2192",arrowup:"\u2191",arrowdown:"\u2193"};function A3(H,V,C){let L=M=>M==="ctrl"&&C?"\u2318":t3[M]?t3[M]:r3[M]?l(V,r3[M]):M.toUpperCase();return H.split("+").map(L).join("+")}var d3=/Mac|iP/.test(navigator.platform),X=class extends Z{constructor(){super(...arguments);this.language="en";this.groups=[];this.disabled=!1;this._key=C=>{let L=this.getRootNode().host;if(this.disabled||!L||!a3(C,L))return;let M=i3(this.groups,this.context,o3(C,d3));M&&(C.preventDefault(),M.run(this.context))}}willUpdate(C){C.has("groups")&&this.setAttribute("role","toolbar")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._key)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._key)}render(){return this.groups.map(C=>C.filter(L=>!L.hidden?.(this.context))).filter(C=>C.length).map(C=>i`<div class="group">${C.map(L=>this._button(L))}</div>`)}_button(C){let{language:L,context:M}=this,e=l(L,j2(C.label,M)),[r]=C.shortcuts??[],t=r?`${e} (${A3(r,L,d3)})`:e,o=C.count?.(M);return i`
      <button class=${V1({round:!0,danger:!!C.danger})}
        title=${t} aria-label=${e}
        ?disabled=${this.disabled||!(C.enabled?.(M)??!0)}
        @click=${()=>C.run(M)}>
        ${u(j2(C.icon,M))}
        ${o?i`<span class="count">${o}</span>`:m}
      </button>
    `}};X.styles=[P,O`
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
    `],d([x()],X.prototype,"language",2),d([x({attribute:!1})],X.prototype,"groups",2),d([x({attribute:!1,hasChanged:()=>!0})],X.prototype,"context",2),d([x({type:Boolean})],X.prototype,"disabled",2),X=d([h("flow-actions")],X);var{I:T7}=c5,n3=H=>H;var p3=()=>document.createComment(""),k1=(H,V,C)=>{let L=H._$AA.parentNode,M=V===void 0?H._$AB:V._$AA;if(C===void 0){let e=L.insertBefore(p3(),M),r=L.insertBefore(p3(),M);C=new T7(e,r,H,H.options)}else{let e=C._$AB.nextSibling,r=C._$AM,t=r!==H;if(t){let o;C._$AQ?.(H),C._$AM=H,C._$AP!==void 0&&(o=H._$AU)!==r._$AU&&C._$AP(o)}if(e!==M||t){let o=C._$AA;for(;o!==e;){let A=n3(o).nextSibling;n3(L).insertBefore(o,M),o=A}}}return C},M1=(H,V,C=H)=>(H._$AI(V,C),H),_7={},x2=(H,V=_7)=>H._$AH=V,m3=H=>H._$AH,v2=H=>{H._$AR(),H._$AA.remove()};var l3=(H,V,C)=>{let L=new Map;for(let M=V;M<=C;M++)L.set(H[M],M);return L},x3=O1(class extends H1{constructor(H){if(super(H),H.type!==l2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(H,V,C){let L;C===void 0?C=V:V!==void 0&&(L=V);let M=[],e=[],r=0;for(let t of H)M[r]=L?L(t,r):r,e[r]=C(t,r),r++;return{values:e,keys:M}}render(H,V,C){return this.dt(H,V,C).values}update(H,[V,C,L]){let M=m3(H),{values:e,keys:r}=this.dt(V,C,L);if(!Array.isArray(M))return this.ut=r,e;let t=this.ut??=[],o=[],A,p,a=0,v=M.length-1,n=0,s=e.length-1;for(;a<=v&&n<=s;)if(M[a]===null)a++;else if(M[v]===null)v--;else if(t[a]===r[n])o[n]=M1(M[a],e[n]),a++,n++;else if(t[v]===r[s])o[s]=M1(M[v],e[s]),v--,s--;else if(t[a]===r[s])o[s]=M1(M[a],e[s]),k1(H,o[s+1],M[a]),a++,s--;else if(t[v]===r[n])o[n]=M1(M[v],e[n]),k1(H,M[a],M[v]),v--,n++;else if(A===void 0&&(A=l3(r,n,s),p=l3(t,a,v)),A.has(t[a]))if(A.has(t[v])){let c=p.get(r[n]),y=c!==void 0?M[c]:null;if(y===null){let B=k1(H,M[a]);M1(B,e[n]),o[n]=B}else o[n]=M1(y,e[n]),k1(H,M[a],y),M[c]=null;n++}else v2(M[v]),v--;else v2(M[a]),a++;for(;n<=s;){let c=k1(H,o[s+1]);M1(c,e[n]),o[n++]=c}for(;a<=v;){let c=M[a++];c!==null&&v2(c)}return this.ut=r,x2(H,o),W}});var v3={numeric_state:(H,V,C)=>`${C} ${U1(H,V.above,V.below)}`,state:(H,V,C)=>{let L=z(V.entity_id)[0],M=z(V.to??V.state);return!M.length||M.some(b)?C:`${C}: ${M.map(e=>Z1(H,L,e)).join(", ")}`}},R7=["at","event_type","event","topic","id"];function s2(H,V,C){let L=q2(H,C.entity_id);if(Object.hasOwn(v3,V))return v3[V](H,C,L);let M=R7.map(r=>C[r]).find(r=>r!=null),e=z(M).filter(r=>!b(r));return[V.replaceAll("_"," "),L,e.join(", ")].filter(Boolean).join(" \xB7 ")}var q2=(H,V)=>z(V).map(C=>a2(H,C)).join(", ");var F7=["if","choose","parallel","sequence","triggers"],E7=["alias","enabled"];function G1(H,V){let C=D(H,V.started);return V.outcome==="running"?l(H.language,"busy_since",{time:C}):V.outcome==="stopped"?l(H.language,"timed_out"):l(H.language,"done_at",{time:C})}var z1={type:"action",label:"type_action",icon:g1,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],runs:!0,editor:"action",refuses:H=>F7.find(V=>V in H),nameOf:H=>["event","scene"].find(V=>V in H),describe(H,V){let C=V.action??V.service;if(typeof C=="string"){let L=b(V.target)?V.target.entity_id:void 0;return[C,q2(H,L)].filter(Boolean).join(" \xB7 ")}return Object.keys(V).find(L=>!E7.includes(L))??""},explain:(H,V,C)=>G1(H,C)};var D7=["and","or","not"],s3=H=>H.condition??D7.find(V=>V in H);function $7(H){let V=Object.entries(H.details).filter(([C,L])=>C!==""&&L.result&&"state"in L.result);return V.length===1?V[0][1]:void 0}var Z3={type:"condition",label:"type_condition",icon:I5,color:"var(--purple-color, #926bc7)",matches:H=>s3(H)!==void 0||"condition"in H,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(H,V)=>s2(H,String(s3(V)),V),explain(H,V,C){let L=(a,v={})=>l(H.language,a,v),M=C.outcome==="yes";if(C.error)return L("no_error",{error:C.error});let e=$7(C)?.result;if(!e)return L(M?"yes_plain":"no_plain");let r=z(V.config.entity_id)[0],t=V.config.attribute===void 0?r:void 0,o=Z1(H,t,e.state),A=M?U1(H,V.config.above,V.config.below):U1(H,e.wanted_state_above,e.wanted_state_below);if(A)return M?L("yes_limits",{value:o,limits:A}):L("no_value",{value:o,wanted:A});if(M)return L("yes_value",{value:o});let p=z(V.config.state??e.wanted_state);return!p.length||p.some(b)?L("no_plain"):L("no_value",{value:o,wanted:p.map(a=>Z1(H,t,a)).join(", ")})}};var Z2=H=>b(H.repeat)?H.repeat:{},u3={type:"repeat",label:"type_repeat",icon:Y5,color:"var(--purple-color, #926bc7)",matches:H=>"repeat"in H,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:H=>"while"in Z2(H)||"until"in Z2(H)?"repeat":void 0,clean(H){if(!b(H.repeat))return H;let{sequence:V,...C}=H.repeat;return{...H,repeat:C}},editor(H){let V=Z2(H);return!("for_each"in V)&&typeof V.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:V.count,change:L=>({...H,repeat:L===void 0?null:{count:L}})}]:[{label:"type_repeat",selector:{object:{}},value:V,change:L=>({...H,repeat:L})}]},describe(H,V){let C=Z2(V);if("count"in C)return l(H.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let L=z(C.for_each).map(M=>b(M)?"\u2026":String(M)).join(", ");return l(H.language,"repeat_each",{items:L})}return l(H.language,"repeat_endless")},explain(H,V,C){let L=C.details.repeat?.result??{},{index:M,count:e,item:r,finished:t}=L;if(t)return l(H.language,"rounds_done",{count:e??0});if(M===void 0)return"";let A=e!=null?r===void 0?"round_of":"round_item":"round",p=b(r)||Array.isArray(r)?"\u2026":r??"";return l(H.language,A,{index:M,count:e??"",item:p})}};var c3={type:"stop",label:"type_stop",icon:C3,color:"var(--quiet)",matches:H=>"stop"in H,ports:()=>[],editor:"action",describe:(H,V)=>V.stop?String(V.stop):"",explain:H=>l(H.language,"stopped")};var S3={type:"trigger",label:"type_trigger",icon:N5,color:"var(--amber-color, #c77700)",starts:!0,matches:H=>"trigger"in H||"platform"in H,ports:()=>["next"],editor:"trigger",describe:(H,V)=>s2(H,String(V.trigger??V.platform),V),explain(H,V,C){let L=D(H,C.started),M=C.details.trigger;if(!M||M.platform===null)return l(H.language,"manual",{time:L});let e=M.entity_id,r=M.to_state;return typeof e=="string"&&r!==void 0&&r!==null?l(H.language,"became",{name:a2(H,e),state:Z1(H,e,r),time:L}):l(H.language,"fired",{time:L})}};var h3={type:"variables",label:"type_variables",icon:e3,color:"var(--quiet)",matches:H=>"variables"in H&&!("action"in H),ports:()=>["next","on_error"],editor:"action",describe:(H,V)=>Object.keys(V.variables??{}).join(", "),explain:(H,V,C)=>G1(H,C)};var f3={type:"wait_for_all",label:"type_wait_for_all",icon:k5,color:"var(--quiet)",matches:H=>"wait_for_all"in H,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:H=>l(H.language,"merge"),explain:(H,V,C)=>l(H.language,C.outcome==="running"?"paths_waiting":"paths_in")};var g3=["delay","wait_for_trigger","wait_template"],O3={type:"wait",label:"type_action",icon:V3,color:z1.color,matches:H=>g3.some(V=>V in H),ports:H=>"timeout"in H&&!("delay"in H)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:H=>g3.find(V=>V in H),describe(H,V){if(!("delay"in V))return l(H.language,"wait_event");let C=f5(V.delay),L=C===void 0?"\u2026":I1(H,C);return l(H.language,"wait",{duration:L})},explain(H,V,C){return C.outcome==="no"?l(H.language,"too_late"):C.outcome==="running"?l(H.language,"waiting_since",{time:D(H,C.started)}):C.outcome==="stopped"?G1(H,C):l(H.language,"waited",{duration:I1(H,A2(C))})}};var u2=[S3,Z3,c3,u3,f3,h3,O3,z1],N7=new Map(u2.map(H=>[H.type,H])),u1=H=>u2.find(V=>V.matches(H)),g=H=>N7.get(H.type)??z1,e1=H=>g(H).ports(H.config);function Q1(H,V){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return g(H).portText?.[V]??C[V]}function X2(H,V){let C=A2(V);return C<.1?"":I1(H,C)}function F(H,V){let C=V.config.alias;if(typeof C=="string"&&C)return C;let L=H.replaceAll("_"," ").trim()||H;return L.charAt(0).toUpperCase()+L.slice(1)}var K1=(H,V)=>g(V).describe(H,V.config);function Y2(H,V,C){return C.outcome==="error"?l(H.language,"failed",{error:C.error??""}):C.outcome==="skipped"?l(H.language,"skipped"):C.outcome==="cancelled"?l(H.language,"interrupted"):g(V).explain?.(H,V,C)??""}function c2(H,V,C,L){let M=J2(L,V);return M?Y2(H,C,M):l(H.language,L.visits[V]?"times":"not_reached",{count:L.visits[V]??0})}function J2(H,V){return H.steps.findLast(C=>C.node===V)}var W7=["next","then","else","on_error"];function y3(H){let V=[];for(let[C,L]of Object.entries(H))for(let M of W7)for(let e of L.links[M]??[])H[e]&&V.push({from:C,port:M,to:e,back:!1,via:[]});return V}function S2(H,V){let C=new Map;for(let t of V)C.set(t.from,[...C.get(t.from)??[],t]);let L=new Map,M=[],e=Object.keys(H),r=[...e.filter(t=>g(H[t]).starts),...e.filter(t=>!V.some(o=>o.to===t)),...e];for(let t of r){if(L.has(t))continue;L.set(t,"open"),M.push(t);let o=[{id:t,index:0}];for(;o.length;){let A=o[o.length-1],p=C.get(A.id)?.[A.index++];p?L.get(p.to)==="open"?p.back=!0:L.has(p.to)||(L.set(p.to,"open"),M.push(p.to),o.push({id:p.to,index:0})):(L.set(A.id,"closed"),o.pop())}}return M}function w3(H,V){let C=new Map(H.map(M=>[M,0])),L=V.filter(M=>!M.back);for(let M=!0;M;){M=!1;for(let{from:e,to:r}of L){let t=C.get(e)+1;C.get(r)<t&&(C.set(r,t),M=!0)}}return C}var b1={next:0,then:-.25,else:.25,on_error:.5},j1=14;var I7=32,U7=12,G7=8,b3=H=>H.reduce((V,C)=>V+C,0)/H.length;function k3(H,V){let C=-1/0,L=H.map((e,r)=>{let t=Math.max(V[r],C+e.size/2);return C=t+e.size/2+I7,t}),M=b3(L.map((e,r)=>V[r]-e));H.forEach((e,r)=>e.cross=L[r]+M)}function P3(H,V,C){let L=S2(H,V),M=w3(L,V),e=new Map,r=[],t=(a,v,n)=>{let s={id:a,layer:v,cross:0,size:n};e.set(a,s),(r[v]??=[]).push(s)};for(let a of L)t(a,M.get(a),C);let o=[];V.forEach((a,v)=>{if(a.back)return;let n=a.from,s=Math.sign(b1[a.port])*(a.port==="on_error"?2:1);for(let c=M.get(a.from)+1;c<M.get(a.to);c++){let y=`#${v}.${c}`;t(y,c,U7),a.via.push(y),o.push([n,y,s]),n=y}o.push([n,a.to,s])});let A=new Map,p=new Map;for(let[a,v,n]of o)p.set(a,[...p.get(a)??[],[v,n]]),A.set(v,[...A.get(v)??[],[a,n]]);for(let a of r)k3(a,a.map((v,n)=>n));for(let a=0;a<G7;a++){let v=a%2===0,n=v?A:p;for(let s of v?r:[...r].reverse()){let c=B=>{let n1=n.get(B.id);return n1?b3(n1.map(([q1,S])=>e.get(q1).cross+(v?1:-1)*S*(C/2))):B.cross},y=new Map(s.map(B=>[B,c(B)]));s.sort((B,n1)=>y.get(B)-y.get(n1)),k3(s,s.map(B=>y.get(B)))}}return e}var C5=18;function z7(H,[V,C],L){if(H.port!=="on_error")return{corners:[],start:[V+L.main/2,C+b1[H.port]*L.cross]};let M=C+L.cross/2;return{corners:[[V,M],[V,M+j1]],start:[V+L.main/2+8,M+j1]}}function B3(H,V,C){let L=V.get(H.from),M=V.get(H.to),{corners:e,start:r}=z7(H,L,C),t=[M[0]-C.main/2,M[1]];return{from:L,to:M,corners:e,start:r,end:t,back:H.back||t[0]<r[0]+10}}function T3({corners:H,start:V,end:C},L,M){return R3([...H,V,[V[0]+24,V[1]],[V[0]+24,L],[C[0]-24,L],[C[0]-24,C[1]],C],M)}function _3({corners:H,start:V,end:C},L,M,e){let r=[V];for(let[o,A]of L)r.push([o-M/2,A],[o+M/2,A]);r.push(C);let t=H.length?R3([...H,V],e):`M ${e(V)}`;for(let o=1;o<r.length;o++){let A=r[o-1],p=r[o];if(A[1]===p[1])t+=` L ${e(p)}`;else{let a=(A[0]+p[0])/2;t+=` C ${e([a,A[1]])} ${e([a,p[1]])} ${e(p)}`}}return t}function R3(H,V){let C=`M ${V(H[0])}`;for(let L=1;L<H.length-1;L++){let[M,e,r]=[H[L-1],H[L],H[L+1]],t=o=>{let A=Math.hypot(o[0]-e[0],o[1]-e[1])||1,p=Math.min(10,A/2)/A;return[e[0]+(o[0]-e[0])*p,e[1]+(o[1]-e[1])*p]};C+=` L ${V(t(M))} Q ${V(e)} ${V(t(r))}`}return`${C} L ${V(H[H.length-1])}`}var Q7=90,F3=40;function K7(H,V){let C=new Map;for(let L of Object.keys(H)){let M=V?.[L];if(!Array.isArray(M)||!M.slice(0,2).every(Number.isFinite)||M.length<2)return;C.set(L,{x:M[0],y:M[1]})}return C}function j7(H,V,C,L){let M=new Map;if(L){S2(H,V);for(let[e,{x:r,y:t}]of L)M.set(e,[r+C.main/2,t+C.cross/2])}else for(let{id:e,layer:r,cross:t}of P3(H,V,C.cross).values())M.set(e,[r*(C.main+Q7)+C.main/2,t]);return M}function q7(H,V,C,L){let M=Math.min(...V.map(t=>H.get(t)[0]))-C.main/2,e=Math.min(...V.map(t=>H.get(t)[1]-C.cross/2),...[...H.values()].map(t=>t[1])),r=[L-M,-e];for(let[t,[o,A]]of H)H.set(t,[o+r[0],A+r[1]]);return r}function H5(H,V,C=!1,L=null){let M=Object.keys(H);if(!M.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}};let e=([S,R])=>C?{x:R,y:S}:{x:S,y:R},r=S=>{let{x:R,y:k}=e(S);return`${E3(R)} ${E3(k)}`},t=C?{main:V.height,cross:V.width}:{main:V.width,cross:V.height},o=y3(H),A=C?void 0:K7(H,L),p=j7(H,o,t,A),a=o.some(S=>S.back)?F3:0,v=q7(p,M,t,a),n=[...p.values()],s=Math.max(...n.map(S=>S[0]))+t.main/2+a,c=Math.max(...M.map(S=>p.get(S)[1]+t.cross/2),...n.map(S=>S[1])),y=o.map(S=>{let R={from:S.from,port:S.port,to:S.to},k=B3(S,p,t);if(!k.back){let S1=S.via.map(R2=>p.get(R2));return{...R,path:_3(k,S1,t.main,r)}}let X1=A&&Math.abs(k.to[1]-k.from[1])>t.cross+2*C5;X1||(c+=C5),s=Math.max(s,k.start[0]+F3);let Y1=X1?(k.from[1]+k.to[1])/2:c;return{...R,path:T3(k,Y1,r)}}),B=M.flatMap(S=>e1(H[S]).map(R=>{let[k,X1]=p.get(S),Y1=R==="on_error",S1=[Y1?k:k+t.main/2,X1+b1[R]*t.cross],R2=Y1?[k+34,S1[1]+j1]:[S1[0]+20,S1[1]];return{from:S,port:R,at:e(S1),label:e(R2)}})),n1=new Map;for(let S of M){let{x:R,y:k}=e(p.get(S));n1.set(S,{x:R-V.width/2,y:k-V.height/2})}let q1=e([s,c]);return{width:q1.x,height:q1.y,nodes:n1,links:y,exits:B,origin:e(v)}}var E3=H=>Math.round(H*10)/10;var D3={label:"zoom_fit",icon:$5,run:H=>H.fitAll()};var $3={label:"zoom_in",icon:m2,run:H=>H.zoomMiddle(1.25)};var N3={label:"zoom_out",icon:Q5,run:H=>H.zoomMiddle(.8)};var W3=[[$3,N3,D3]];var I3=({from:H,port:V,at:C},L,M,e)=>i`
  <button
    class=${V1({dot:!0,failed:V==="on_error",active:M})}
    data-from=${H}
    data-port=${V}
    style="left:${C.x}px;top:${C.y}px"
    title=${L}
    aria-label=${L}
    @click=${r=>{r.stopPropagation(),e()}}
  ></button>
`,U3=({x:H,y:V},C,L)=>i`
  <button class="remove round card" style="left:${H}px;top:${V}px" title=${C} aria-label=${C}
    @click=${M=>{M.stopPropagation(),L()}}>
    ${u(C1)}
  </button>
`;var Q=H=>({x:H.clientX,y:H.clientY});var G3=(H,V)=>{let C=V.target instanceof Element&&V.target.closest(".dot");if(!C)return;let{from:L,port:M}=C.dataset;return H.from=H.drawing.exits.find(r=>r.from===L&&r.port===M),H.pointer=void 0,{move(r){H.pointer=H.inside(r)},end(r){H.pointer&&H.connect(r&&H.nodeUnder(r))},stop:()=>{H.from=H.pointer=void 0}}};var z3=10,Q3=(H,V)=>{let C=H.nodeAt(V.target);if(!H.editing||H.narrow||H.from||!C)return;let L=Q(V),M=H.selected.includes(C)?H.selected:[C],e=t=>{let{nodes:o,origin:A}=H.drawing,{x:p,y:a}=o.get(t);return{x:p-A.x,y:a-A.y}},r=new Map(M.map(t=>[t,e(t)]));return{move(t){let{zoom:o}=H.view,{x:A,y:p}=r.get(C),a=(c,y)=>Math.round((c+y/o)/z3)*z3,v={x:a(A,t.x-L.x)-A,y:a(p,t.y-L.y)-p},n=e(C);if(n.x===A+v.x&&n.y===p+v.y)return;let s=M.map(c=>{let y=r.get(c);return[c,[y.x+v.x,y.y+v.y]]});H.tell("nodes-moved",Object.fromEntries(s))}}};var h2=H=>({move:(V,C)=>H.pan(V.x-C.x,V.y-C.y)});var E={width:230,height:84},c1=24,K3=.2,X7=2,j3=(H,V,C)=>Math.min(C,Math.max(V,H));function q3(H,V,C,L,M){let{width:e,height:r}=H,t=Math.min((e-2*c1)/V.width,(r-2*c1)/V.height),o=j3(t,M?K3:.85,1),A=(p,a,v,n,s)=>a*o<=p-2*c1?(p-a*o)/2:v?c1:p/2-(n+s)*o;return{x:A(e,V.width,!L,C.x,E.width/2),y:A(r,V.height,L,C.y,E.height/2),zoom:o}}function X3({x:H,y:V,zoom:C},L,{x:M,y:e}){let r=j3(C*L,K3,X7),t=r/C;return{x:M-(M-H)*t,y:e-(e-V)*t,zoom:r}}function Y3({x:H,y:V,zoom:C},L,M){let e=(r,t,o)=>r<c1?c1-r:Math.min(0,o-c1-r-t*C);return{x:e(H+L.x*C,E.width,M.width),y:e(V+L.y*C,E.height,M.height)}}var J3=(H,V)=>{if(!H.editing||!V.shiftKey||H.nodeAt(V.target))return;let C=H.inside(Q(V)),L=()=>{H.box=void 0};return{move(M){H.box={from:C,to:H.inside(M)}},end(M){let{box:e}=H;L(),M&&e&&H.tell("node-selected",Y7(H.drawing.nodes,e))},stop:L}};function Y7(H,{from:V,to:C}){let L=(M,e,r,t)=>M<Math.max(r,t)&&M+e>Math.min(r,t);return[...H].filter(([,{x:M,y:e}])=>L(M,E.width,V.x,C.x)&&L(e,E.height,V.y,C.y)).map(([M])=>M)}var C0=[G3,Q3,J3,h2];var H0=H=>({move(V,C,L){if(!L)return;let M=e=>Math.hypot(e.x-L.x,e.y-L.y)||1;H.pan((V.x-C.x)/2,(V.y-C.y)/2),H.zoomAt(M(V)/M(C),{x:(V.x+L.x)/2,y:(V.y+L.y)/2})}});var V0=J`
  <defs>
    ${["","-taken","-failed"].map(H=>J`
        <marker id="arrow${H}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${H}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function L0({port:H,taken:V,path:C},L){let M=H==="on_error";return J`
    <path class=${["link",V&&"taken",M&&"failed",L&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end="url(#arrow${M?"-failed":V?"-taken":""})"></path>`}var M0=({from:H,port:V,to:C,path:L},M)=>J`
  <path class="grip" d=${L}
    @click=${e=>M(e,{from:H,port:V,to:C})}></path>`,e0=(H,V)=>H&&V?J`<path class="link chosen" d="M ${H.x} ${H.y} L ${V.x} ${V.y}"></path>`:m;function r0(H){let V=document.createElementNS("http://www.w3.org/2000/svg","path");return V.setAttribute("d",H),V.getPointAtLength(V.getTotalLength()/2)}function t0(H,{id:V,node:C,place:L,run:M,selected:e,refused:r,click:t,focus:o}){let A=g(C),p=M?.visits[V]??0,a=M?J2(M,V)?.outcome:void 0,v=M?c2(H,V,C,M):K1(H,C);return i`
    <button
      class=${V1({node:!0,card:!0,[`is-${a}`]:!!a,unreached:!!M&&!p,disabled:!C.enabled,selected:e,refused:r})}
      data-id=${V}
      style="left:${L.x}px;top:${L.y}px;--tint:${A.color}"
      aria-pressed=${e?"true":"false"}
      title=${v}
      @click=${t}
      @focus=${o}
    >
      <span class="kind">${u(A.icon,l(H.language,A.label))}</span>
      <span class="words">
        <span class="title">${F(V,C)}</span>
        <span class="line">
          ${!M&&!C.enabled?l(H.language,"disabled"):v}
        </span>
      </span>
      ${a?i`
            <span class="badge outcome-${a}">
              ${u(y1[a])}
              ${p>1?i`<span class="count">${p}×</span>`:m}
            </span>
          `:m}
    </button>
  `}var o0=O`  :host {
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
    transform: translate(-10px, -50%);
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
    width: ${E.width}px;
    height: ${E.height}px;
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
`;var J7=5,C4=56,H4=({from:H,to:V})=>i`
  <div class="box" style="left:${Math.min(H.x,V.x)}px;top:${Math.min(H.y,V.y)}px;
    width:${Math.abs(H.x-V.x)}px;height:${Math.abs(H.y-V.y)}px"></div>
`,w=class extends Z{constructor(){super(...arguments);this.selected=[];this.narrow=!1;this.editing=!1;this.view={x:0,y:0,zoom:1};this.drawing=H5({},E);this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>this._untouched&&this._fit());this._wheel=C=>{C.preventDefault(),C.ctrlKey||C.metaKey?this.zoomAt(Math.exp(-C.deltaY/200),Q(C)):this.pan(-C.deltaX,-C.deltaY)};this._choose=(C,L)=>{this._dragging||this.from||(C.stopPropagation(),this._link=L,this.updateComplete.then(()=>this.renderRoot.querySelector(".remove")?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this.from=this.box=this._link=this._gesture=void 0),!C.has("flow")&&!C.has("narrow"))return;let L=C.get("flow"),M=L?.flow_id===this.flow.flow_id&&!C.has("narrow");if(M&&L.nodes===this.flow.nodes&&L.layout===this.flow.layout)return;let{origin:e}=this.drawing;if(this.drawing=H5(this.flow.nodes,E,this.narrow,this.flow.layout),this._untouched=!M||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!L?.layout)return;let{x:r,y:t,zoom:o}=this.view,A=this.drawing.origin;this.view={x:r+(e.x-A.x)*o,y:t+(e.y-A.y)*o,zoom:o}}get places(){return Object.fromEntries([...this.drawing.nodes].map(([C,{x:L,y:M}])=>[C,[Math.round(L),Math.round(M)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,L={}){return l(this.hass.language,C,L)}_fit(C=!1){let L=this._space,M=this.drawing;if(!L.width||!L.height||!M.width)return;let e=Object.keys(this.flow.nodes).find(o=>this._starts(o)),r=e&&M.nodes.get(e)||{x:0,y:0},t=q3(L,M,r,this.narrow,C);this.view={...t,y:t.y+L.top}}get _space(){let{width:C,height:L}=this._stage.getBoundingClientRect(),M=this.editing&&!this.narrow?C4:0;return{width:C,height:L-M,top:M}}fitAll(){this._fit(!0)}_starts(C){let L=this.flow.nodes[C];return!!(L&&g(L).starts)}zoomAt(C,L){let M=this._stage.getBoundingClientRect();this._untouched=!1,this.view=X3(this.view,C,{x:L.x-M.x,y:L.y-M.y})}zoomMiddle(C){let{x:L,y:M,width:e,height:r}=this._stage.getBoundingClientRect();this.zoomAt(C,{x:L+e/2,y:M+r/2})}pan(C,L){this._untouched=!1,this.view={...this.view,x:this.view.x+C,y:this.view.y+L}}nodeAt(C){return(C instanceof Element?C.closest(".node"):null)?.dataset.id}nodeUnder({x:C,y:L}){return this.nodeAt(this.renderRoot.elementFromPoint(C,L))}inside({x:C,y:L}){let M=this._stage.getBoundingClientRect(),{view:e}=this;return{x:(C-M.x-e.x)/e.zoom,y:(L-M.y-e.y)/e.zoom}}connect(C){let L=this.from;this.from=this.pointer=void 0,!(!L||!C||C===L.from||this._starts(C))&&this.tell("connected",{from:L.from,port:L.port,to:C})}tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}_remove(){let C=this._link;this._link=void 0,C&&this.tell("disconnected",C)}_key(C){C.key==="Escape"&&(this.from=this._link=void 0),!(!this._link||C.key!=="Delete"&&C.key!=="Backspace")&&(C.preventDefault(),this._remove())}_down(C){if(!(C.pointerType==="mouse"&&C.button!==0)){if(this._pointers.set(C.pointerId,Q(C)),this._pointers.size>1){this._gesture?.stop?.(),this.from=this.pointer=void 0,this._gesture=H0(this);return}this._pressed=Q(C),this._dragging=!1;for(let L of C0)if(this._gesture=L(this,C))break;this.from&&(this._link=void 0)}}_drag(C){let L=this._pointers.get(C.pointerId);if(!L)return;let M=Q(C);if(!this._dragging&&this._pressed){if(Math.hypot(M.x-this._pressed.x,M.y-this._pressed.y)<J7)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}this._pointers.set(C.pointerId,M);let e=[...this._pointers].find(([r])=>r!==C.pointerId)?.[1];this._gesture?.move(M,L,e)}_up(C){this._pointers.delete(C.pointerId)&&(this._gesture?.end?.(C.type==="pointerup"?Q(C):void 0),this._gesture=this._pointers.size?h2(this,C):void 0)}_click(C,L){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this.from){this.connect(L);return}if(L&&this.editing&&(C.shiftKey||C.ctrlKey||C.metaKey)){let M=this.selected.filter(r=>r!==L),e=M.length===this.selected.length;this.tell("node-selected",e?[...M,L]:M);return}this.tell("node-selected",L?[L]:[])}show(C){let L=this.drawing.nodes.get(C);if(!L||this._pointers.size)return;this._stage.scrollTo(0,0);let M=this._space,{x:e,y:r}=Y3({...this.view,y:this.view.y-M.top},L,M);(e||r)&&this.pan(e,r)}render(){let{x:C,y:L,zoom:M}=this.view,e=this.drawing,r=new Set(this.run?.links.map(n=>n.join(" "))),t=e.links.map(n=>({...n,taken:r.has(`${n.from} ${n.port} ${n.to}`)}));t.sort((n,s)=>Number(n.taken)-Number(s.taken));let o=new Set(e.links.map(n=>`${n.from} ${n.port}`)),A=e.exits.filter(({from:n,port:s})=>s!=="next"&&(o.has(`${n} ${s}`)||this.editing&&s!=="on_error")),p=n=>n.from===this._link?.from&&n.port===this._link.port&&n.to===this._link.to,a=t.find(p),v=a&&r0(a.path);return i`
      <div
        class=${V1({stage:!0,traced:!!this.run,connecting:!!this.from})}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${n=>this._click(n)}
        @keydown=${this._key}
      >
        <div class="world" style="transform: translate(${C}px, ${L}px) scale(${M})">
          <svg class="links" width=${e.width} height=${e.height} aria-hidden="true">
            ${V0} ${t.map(n=>L0(n,n===a))}
            ${this.editing?t.map(n=>M0(n,this._choose)):m}
            ${e0(this.from?.at,this.pointer)}
          </svg>
          ${A.map(({label:n,port:s,from:c})=>i`
              <span class="label" style="left:${n.x}px;top:${n.y}px">
                ${this._text(Q1(this.flow.nodes[c],s))}
              </span>
            `)}
          ${x3(e.nodes,([n])=>n,([n,s])=>this._node(n,s))}
          ${this.editing?e.exits.map(n=>this._dot(n)):m}
          ${a&&v?U3(v,this._text("disconnect",{name:this._name(a.to)}),()=>this._remove()):m}
          ${this.box?H4(this.box):m}
        </div>
      </div>
      ${this.editing&&!e.nodes.size?i`<div class="hint words card" role="status">${this._text("new_flow_help")}</div>`:m}
      ${this.from?i`
            <div class="hint card" role="status">
              ${this._text("connect_to",{name:this._name(this.from.from)})}
              <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
                @click=${()=>this.from=void 0}>
                ${u(C1)}
              </button>
            </div>
          `:m}
      <flow-actions class="zoom card" .language=${this.hass.language} .groups=${W3}
        .context=${this}></flow-actions>
    `}_name(C){return F(C,this.flow.nodes[C])}_dot(C){let{from:L,port:M}=C,e=this._text("connect",{name:this._name(L),port:this._text(Q1(this.flow.nodes[L],M))}),r=this.from?.from===L&&this.from.port===M;return I3(C,e,r,()=>{this._dragging=!1,this.from=C})}_node(C,L){let M=this.flow.nodes[C];return M?t0(this.hass,{id:C,node:M,place:L,run:this.run,selected:this.selected.includes(C),refused:!!this.from&&(this._starts(C)||this.from?.from===C),click:e=>this._click(e,C),focus:()=>this.show(C)}):m}};w.styles=[P,o0],d([x({attribute:!1})],w.prototype,"hass",2),d([x({attribute:!1})],w.prototype,"flow",2),d([x({attribute:!1})],w.prototype,"run",2),d([x({attribute:!1})],w.prototype,"selected",2),d([x({type:Boolean,reflect:!0})],w.prototype,"narrow",2),d([x({type:Boolean,reflect:!0})],w.prototype,"editing",2),d([f()],w.prototype,"from",2),d([f()],w.prototype,"pointer",2),d([f()],w.prototype,"box",2),d([f()],w.prototype,"view",2),d([f()],w.prototype,"_link",2),d([i2(".stage")],w.prototype,"_stage",2),w=d([h("flow-canvas")],w);var r1=class extends Z{constructor(){super(...arguments);this.cards=[];this.narrow=!1}render(){let{context:C}=this;return this.cards.map(L=>L.shows?.(C)??!0?L.render(C):m)}};r1.styles=[P,L1,w1],d([x({attribute:!1})],r1.prototype,"cards",2),d([x({attribute:!1,hasChanged:()=>!0})],r1.prototype,"context",2),d([x({type:Boolean,reflect:!0})],r1.prototype,"narrow",2),r1=d([h("flow-cards")],r1);var t1=H=>H.layout;function f2(H,V){let C=H;for(let L=2;C in V;L++)C=`${H}_${L}`;return C}var g2=(H,V)=>({type:u1(H).type,enabled:H.enabled!==!1,links:V,config:H});var V5=(H,V)=>({...H,layout:{...H.layout,...V}});function o1(H,V,C,L){let M=t1(H);if(!M)return H;let e=C==="x"?0:1,r=L(...V.map(o=>M[o][e])),t=V.map(o=>{let[A,p]=M[o];return[o,C==="x"?[r,p]:[A,r]]});return V5(H,Object.fromEntries(t))}var i0={label:"align_bottom",icon:y5,shortcuts:["ctrl+shift+arrowdown"],hidden:({narrow:H})=>H,enabled:({selected:H})=>H.length>1,run:({session:H,draft:V,selected:C})=>H.change(o1(V,C,"y",Math.max))};var a0={label:"align_left",icon:g5,shortcuts:["ctrl+shift+arrowleft"],hidden:({narrow:H})=>H,enabled:({selected:H})=>H.length>1,run:({session:H,draft:V,selected:C})=>H.change(o1(V,C,"x",Math.min))};var A0={label:"align_right",icon:O5,shortcuts:["ctrl+shift+arrowright"],hidden:({narrow:H})=>H,enabled:({selected:H})=>H.length>1,run:({session:H,draft:V,selected:C})=>H.change(o1(V,C,"x",Math.max))};var d0={label:"align_top",icon:w5,shortcuts:["ctrl+shift+arrowup"],hidden:({narrow:H})=>H,enabled:({selected:H})=>H.length>1,run:({session:H,draft:V,selected:C})=>H.change(o1(V,C,"y",Math.min))};var n0={label:"arrange",icon:W5,hidden:({narrow:H})=>H,enabled:({draft:H})=>Object.keys(H.nodes).length>0,run:({arrange:H})=>H()};var V4=50;function P1(H,V){let C={};for(let M of V){let e=H.nodes[M],r=Object.entries(e.links).map(([t,o])=>[t,o.filter(A=>V.includes(A))]);C[M]={...e,links:Object.fromEntries(r)}}let L=t1(H);return{nodes:C,places:L&&Object.fromEntries(V.map(M=>[M,L[M]]))}}function O2(H,V){let C={...H.nodes},L=new Map;for(let e of Object.keys(V.nodes)){let r=e in C?f2(e.replace(/_\d+$/,""),C):e;L.set(e,r),C[r]=V.nodes[e]}for(let[e,r]of L){let t=Object.entries(V.nodes[e].links).map(([o,A])=>[o,A.map(p=>L.get(p))]);C[r]={...V.nodes[e],links:Object.fromEntries(t)}}let M=H.layout&&{...H.layout,...L4(H,V,L)};return{flow:{...H,nodes:C,layout:M},ids:[...L.values()]}}function L4(H,V,C){let L=new Set(Object.values(t1(H)??{}).map(String)),M=Object.keys(V.nodes).map((t,o)=>[t,V.places?.[t]??[0,o*116]]),e=0,r=([t,o])=>[t+e,o+e];for(;M.some(([,t])=>L.has(String(r(t))));)e+=V4;return Object.fromEntries(M.map(([t,o])=>[C.get(t),r(o)]))}var L5,i1={get part(){return L5},set part(H){L5=H},get size(){return Object.keys(L5?.nodes??{}).length}};var p0={label:"copy",icon:R5,shortcuts:["ctrl+c"],enabled:({selected:H})=>H.length>0,run({session:H,draft:V,selected:C}){i1.part=P1(V,C),H.set({})}};function M5(H,V){return Object.fromEntries(Object.entries(H).map(([C,L])=>{if(!Object.values(L.links).some(e=>e.some(r=>V.includes(r))))return[C,L];let M=Object.entries(L.links).map(([e,r])=>[e,r.filter(t=>!V.includes(t))]);return[C,{...L,links:Object.fromEntries(M)}]}))}var m0=(H,V)=>Object.entries(H.nodes).some(([C,L])=>Object.values(L.links).some(M=>V.includes(C)?M.length>0:M.some(e=>V.includes(e))));function l0(H,V){let C=M5(H.nodes,V);for(let L of V)C[L]={...C[L],links:{}};return{...H,nodes:C}}function a1(H,V){let C=L=>Object.fromEntries(Object.entries(L).filter(([M])=>!V.includes(M)));return{...H,nodes:M5(C(H.nodes),V),layout:H.layout&&C(H.layout)}}var x0={label:"cut",icon:F5,shortcuts:["ctrl+x"],enabled:({selected:H})=>H.length>0,run({session:H,draft:V,selected:C}){i1.part=P1(V,C),H.change(a1(V,C))}};var v0={label:"disconnect_nodes",icon:G5,shortcuts:["ctrl+shift+d"],enabled:({draft:H,selected:V})=>m0(H,V),run:({session:H,draft:V,selected:C})=>H.change(l0(V,C))};var s0={label:"duplicate",icon:E5,shortcuts:["ctrl+d"],enabled:({selected:H})=>H.length>0,run({session:H,draft:V,selected:C,select:L}){let{flow:M,ids:e}=O2(V,P1(V,C));H.change(M),L(e)}};var Z0={label:"paste",icon:D5,shortcuts:["ctrl+v"],count:()=>i1.size,enabled:()=>i1.size>0,run({session:H,draft:V,select:C}){let{flow:L,ids:M}=O2(V,i1.part);H.change(L),C(M)}};var u0={label:"redo",icon:q5,shortcuts:["ctrl+shift+z","ctrl+y"],enabled:({session:H})=>H.canRedo,run:({session:H})=>H.redo()};var c0={label:"remove_node",icon:f1,shortcuts:["delete","backspace"],danger:!0,enabled:({selected:H})=>H.length>0,run:({session:H,draft:V,selected:C})=>H.change(a1(V,C))};var S0={label:"run_nodes",icon:g1,shortcuts:["ctrl+enter"],enabled:({draft:H,selected:V})=>V.length>0&&V.every(C=>g(H.nodes[C]).runs),async run({hass:H,session:V,draft:C,selected:L,notify:M,text:e}){let r=L.map(o=>{let{enabled:A,...p}=C.nodes[o].config;return p}),t=L.map(o=>F(o,C.nodes[o])).join(", ");V.set({error:void 0});try{await H.callWS({type:"execute_script",sequence:r}),M(e("run_nodes_done",{name:t}))}catch(o){V.set({error:e("run_nodes_failed",{name:t,error:I(o)})})}}};var h0={label:"select_all",icon:J5,shortcuts:["ctrl+a"],enabled:({draft:H})=>Object.keys(H.nodes).length>0,run:({draft:H,select:V})=>V(Object.keys(H.nodes))};function y2(H,V,C){let L=g2(C,{});for(let M of e1(L)){let e=H.nodes[V].links[M];e&&(L.links[M]=e)}return{...H,nodes:{...H.nodes,[V]:L}}}function f0({draft:H,selected:V}){let C=V.filter(L=>H.nodes[L].enabled).length;return C===V.length?"on":C?"both":"off"}var g0={label:H=>({on:"disable",off:"enable",both:"toggle"})[f0(H)],icon:H=>({on:b5,off:P5,both:L3})[f0(H)],shortcuts:["ctrl+e"],enabled:({selected:H})=>H.length>0,run({session:H,draft:V,selected:C}){let L=V;for(let M of C){let{enabled:e,...r}=L.nodes[M].config;L=y2(L,M,L.nodes[M].enabled?{...r,enabled:!1}:r)}H.change(L)}};var O0={label:"undo",icon:M3,shortcuts:["ctrl+z"],enabled:({session:H})=>H.canUndo,run:({session:H})=>H.undo()};var y0=[[O0,u0],[S0],[h0],[s0,p0,x0,Z0],[v0,g0],[a0,A0,d0,i0,n0],[c0]];var w0=["trigger","condition","action"],M4=60,e4=H=>new Promise(V=>setTimeout(V,H)),K=class extends Z{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}async _prepare(){for(let C=0;C<M4&&this.isConnected;C++){let L=this.renderRoot.querySelector("ha-selector")?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(!this.config&&L)return;if(L?.shadowRoot?.querySelector(`ha-automation-${this.kind}-row`)){let M=document.createElement("style");M.textContent=".buttons { display: none !important; }",L.shadowRoot.append(M),L.expandAll?.();return}await e4(50)}this._missing=!customElements.get("ha-selector")}render(){return this._missing?this.config?i`<p>${l(this.hass.language,"edit_no_settings")}</p>`:m:i`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${C=>{C.stopPropagation(),this.dispatchEvent(new CustomEvent("configs",{detail:C.detail.value??[]}))}}
      ></ha-selector>
    `}};K.styles=O`
    :host {
      display: block;
    }
  `,d([x({attribute:!1})],K.prototype,"hass",2),d([x()],K.prototype,"kind",2),d([x({attribute:!1})],K.prototype,"config",2),d([x({type:Boolean})],K.prototype,"narrow",2),d([f()],K.prototype,"_missing",2),K=d([h("flow-settings")],K);var w2={x:320,y:116};function r4(H,V){let{type:C,nameOf:L}=u1(H),M=H.alias??H[C],r=(typeof M=="string"&&M?M:L?.(H)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40);return f2(r||C,V)}function t4(H,V){let C=Object.values(t1(H)??{}),L=V&&t1(H)?.[V],[M,e]=L?[L[0]+w2.x,L[1]]:[Math.min(0,...C.map(r=>r[0])),Math.max(-w2.y,...C.map(r=>r[1]))+w2.y];for(;C.some(r=>Math.abs(r[0]-M)<240&&Math.abs(r[1]-e)<100);)e+=w2.y;return[M,e]}function k0(H,V,C){let L=r4(V,H.nodes),M=g2(u1(V).clean?.(V)??V,{}),e={...H.nodes,[L]:M},r=C===void 0?void 0:H.nodes[C],t;if(C!==void 0&&r&&!g(M).starts){t=C;let p=e1(r).slice(0,g(r).twoSided?2:1).find(a=>!r.links[a]?.length);p&&(e[C]={...r,links:{...r.links,[p]:[L]}})}let o=H.layout&&{...H.layout,[L]:t4(H,t)};return{flow:{...H,nodes:e,layout:o},id:L}}function k2(H,V,C){let{session:L,select:M,text:e}=H;for(let r of V){let t=u1(r).refuses?.(r);if(L.set({error:t&&e("edit_tree",{name:t})}),t)return;let{flow:o,id:A}=k0(L.draft,r,C);L.change(o),C=A,M([A])}}function b0(H,V,C){let{session:L}=H,[M,...e]=C;if(!M){L.change(a1(L.draft,[V]));return}L.change(y2(L.draft,V,M),`settings ${V}`),e.length&&k2(H,e,V)}var P0={render(H){let{hass:V,narrow:C,selected:L,text:M}=H,e=L.length===1?L[0]:void 0;return i`
      <section class="card add">
        <h2>${M("add_node")}</h2>
        <div class="kinds">${w0.map(r=>i`
            <flow-settings .hass=${V} .kind=${r} .narrow=${C}
              @configs=${t=>k2(H,t.detail,e)}></flow-settings>
          `)}</div>
        <div class="start">
          ${u2.map(r=>r.add?i`
                  <button class="plain" @click=${()=>k2(H,[r.add.config],e)}>
                    ${u(r.icon)} ${M(r.add.label)}
                  </button>
                `:m)}
        </div>
      </section>
    `}};var B0={shows:({session:H,running:V})=>H.rebuilt&&V,render:({text:H})=>i`<section class="card" role="status">${H("edit_busy")}</section>`};function b2(H,{from:V,port:C,to:L},M){let e=H.nodes[V],r=(e.links[C]??[]).filter(o=>o!==L),t={...e.links,[C]:M?[...r,L]:r};return{...H,nodes:{...H.nodes,[V]:{...e,links:t}}}}var T0={shows:({selected:H})=>H.length===1,render(H){let{draft:V,session:C,selected:L,text:M}=H,e=L[0],r=V.nodes[e],t=e1(r).flatMap(o=>(r.links[o]??[]).map(A=>({from:e,port:o,to:A})));return i`
      <section class="card">
        <h2>${F(e,r)}</h2>
        <h3>${M("connections")}</h3>
        ${t.length?t.map(o=>o4(H,o)):i`<p class="hint">${M("connections_none")}</p>`}
        <button class="plain remove" @click=${()=>C.change(a1(V,[e]))}>
          ${u(f1)} ${M("remove_node")}
        </button>
      </section>
    `}};function o4({draft:H,session:V,text:C},L){let M=F(L.to,H.nodes[L.to]),e=C("disconnect",{name:M});return i`
    <div class="connection">
      <span class="hint">${C(Q1(H.nodes[L.from],L.port))}</span>
      <span>${M}</span>
      <button class="round" title=${e} aria-label=${e}
        @click=${()=>V.change(b2(H,L,!1))}>
        ${u(C1)}
      </button>
    </div>
  `}var _0=({session:H,flow:V,text:C})=>H.outdated(V)?C("edit_changed"):H.error,R0={shows:H=>!!_0(H),render:H=>i`<section class="card error" role="alert">${_0(H)}</section>`};var F0={render:({narrow:H,text:V})=>i`
    <section class="card">
      <p class="hint">${V(H?"edit_help_phone":"edit_help")}</p>
    </section>
  `};var E0={shows:({session:H})=>H.leaving,render:({session:H,leave:V,text:C})=>i`
    <section class="card" role="alert">
      <p>${C("edit_leave")}</p>
      <div class="start">
        <button class="plain" @click=${V}>${C("edit_discard")}</button>
        <button class="main" @click=${()=>H.set({leaving:!1})}>
          ${C("edit_continue")}
        </button>
      </div>
    </section>
  `};var D0={name:"alias",required:!0,selector:()=>({text:{}})};var $0={name:"description",selector:()=>({text:{multiline:!0}})};var B1=(H,V,C)=>({select:{mode:"dropdown",options:C.map(L=>({value:L,label:H(`${V}_${L}`)}))}}),P2=H=>({number:{min:1,max:H,mode:"box"}});var N0={name:"initial_state",usual:"last",more:!0,selector:H=>B1(H,"initial_state",["last","on","off"]),read:H=>H?"on":"off",write:H=>H==="on"};var i4=["silent","debug","info","warning","error","critical"],W0={name:"max_exceeded",usual:"warning",more:!0,selector:H=>B1(H,"max_exceeded",i4),read:H=>String(H).toLowerCase()};var I0={name:"max_steps",usual:1e3,more:!0,selector:()=>P2(1e5)};var U0={name:"max",usual:10,shows:H=>H.mode==="queued"||H.mode==="parallel",selector:()=>P2(100)};var G0={name:"mode",usual:"single",selector:H=>B1(H,"mode",["single","restart","queued","parallel"])};var z0={name:"trigger_variables",more:!0,selector:()=>({object:{}})};var B2=[D0,$0,G0,U0,N0,W0,I0,z0];var a4=new Map(B2.map(H=>[H.name,H]));function e5(H){let V={...H};for(let{name:C,usual:L,read:M}of B2)C in V?V[C]=M?M(V[C]):V[C]:L!==void 0&&(V[C]=L);return V}function Q0(H,V){let C=e5(H),L={...H};for(let M of new Set([...Object.keys(C),...Object.keys(V)])){let e=V[M];if(e===C[M])continue;let{usual:r,write:t}=a4.get(M)??{};e==null||e===""||e===r?delete L[M]:L[M]=t?t(e):e}return L}function K0(H,V){let C=B2.filter(M=>M.shows?.(H)??!0),L=({name:M,required:e,selector:r})=>({name:M,selector:r(V),...e&&{required:e}});return[...C.filter(({more:M})=>!M).map(L),{name:"",type:"expandable",flatten:!0,title:V("property_more"),schema:C.filter(({more:M})=>M).map(L)}]}var j0=(H,V)=>H?V(`property_${H}`):"";var T1=class extends Z{constructor(){super(...arguments);this.properties={}}render(){let C=M=>l(this.hass.language,M),L=e5(this.properties);return i`
      <ha-form
        .hass=${this.hass}
        .data=${L}
        .schema=${K0(L,C)}
        .computeLabel=${({name:M})=>j0(M,C)}
        @value-changed=${M=>{M.stopPropagation();let e=Q0(this.properties,M.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:e}))}}
      ></ha-form>
    `}};d([x({attribute:!1})],T1.prototype,"hass",2),d([x({attribute:!1})],T1.prototype,"properties",2),T1=d([h("flow-properties")],T1);var q0={shows:({selected:H})=>!H.length,render(H){let{hass:V,draft:C,session:L,text:M}=H;return i`
      <section class="card properties">
        <h2>${M("properties")}</h2>
        <flow-properties .hass=${V} .properties=${C.properties}
          @properties=${({detail:e})=>{let r=String(e.alias??C.flow_id);L.change({...C,alias:r,properties:e},"properties")}}></flow-properties>
        ${L.deleting?d4(H):C.flow_id?A4(H):m}
      </section>
    `}},A4=({session:H,text:V})=>i`
  <button class="plain remove" ?disabled=${H.saving}
    @click=${()=>H.set({deleting:!0})}>
    ${u(f1)} ${V("delete_flow")}
  </button>
`,d4=({flow:H,session:V,remove:C,text:L})=>i`
  <div role="alert">
    <p>${L("delete_sure",{name:H.alias})}</p>
    <div class="start">
      <button class="plain" @click=${()=>V.set({deleting:!1})}>${L("cancel")}</button>
      <button class="plain remove" @click=${C}>${L("delete_yes")}</button>
    </div>
  </div>
`;var X0=O1(class extends H1{constructor(){super(...arguments),this.key=m}render(H,V){return this.key=H,V}update(H,[V,C]){return V!==this.key&&(x2(H),this.key=V),C}});var A1=class extends Z{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:L,...M}=this.config;return C?{alias:C,...M}:M}}}render(){return[this._name,...this.fields].map(({label:C,selector:L,value:M,change:e})=>i`
        <ha-selector
          .hass=${this.hass}
          .label=${l(this.hass.language,C)}
          .selector=${L}
          .value=${M}
          .required=${!1}
          @value-changed=${r=>{r.stopPropagation();let t=[e(r.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:t}))}}
        ></ha-selector>
      `)}};A1.styles=O`
    :host {
      display: block;
    }
  `,d([x({attribute:!1})],A1.prototype,"hass",2),d([x({attribute:!1})],A1.prototype,"config",2),d([x({attribute:!1})],A1.prototype,"fields",2),A1=d([h("flow-fields")],A1);var Y0={shows:({selected:H})=>H.length===1,render(H){let V=H.selected[0];return X0(V,n4(H,V))}};function n4(H,V){let{hass:C,narrow:L,draft:M}=H,e=M.nodes[V],{editor:r}=g(e),t=o=>b0(H,V,o.detail);return typeof r=="function"?i`
      <section class="card">
        <flow-fields .hass=${C} .config=${e.config} .fields=${r(e.config)}
          @configs=${t}></flow-fields>
      </section>
    `:i`
    <flow-settings .hass=${C} .kind=${r} .config=${e.config} .narrow=${L}
      @configs=${t}></flow-settings>
  `}var J0={shows:({selected:H})=>H.length>1,render:({selected:H,text:V})=>i`
    <section class="card">
      <h2>${V("selected",{count:H.length})}</h2>
      <p class="hint">${V("selected_help")}</p>
    </section>
  `};var C7=[E0,R0,B0,Y0,T0,J0,q0,P0,F0];var T2=class{constructor(V){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.undone=[];this.version="";this.saved=!1;this.changed=V}get canUndo(){return this.history.length>0}get canRedo(){return this.undone.length>0}get rebuilt(){let[V,C]=[this.draft,this.original];return V?.nodes!==C?.nodes||V?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(V){return!this.saving&&V.nodes!==this.shown}create(V,C,L){this.shown=V.nodes,this.original=this.draft={...V,alias:C,layout:L,properties:{alias:C}},this.changed()}async open(V,C,L,M){try{let{flow_id:e}=C,r=await V.callWS({type:"flow/config",flow_id:e});if(M().nodes!==C.nodes)return;let t=Object.fromEntries(Object.entries(C.nodes).map(([A,p])=>[A,{...p,config:r.nodes[A]}]));this.version=r.version,this.shown=C.nodes;let{properties:o}=r;this.original=this.draft={...C,nodes:t,layout:L,properties:o}}catch(e){this.error=I(e)}this.changed()}close(V=!1){V&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.undone=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(V,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft]),this.undone=[],this.subject=C,this.error=void 0,this.draft=V,this.changed()}place(V){this.draft&&(this.draft={...this.draft,layout:V}),this.changed()}undo(){this.swap(this.history,this.undone)}redo(){this.swap(this.undone,this.history)}swap(V,C){let L=V.pop();L&&(C.push(this.draft),this.draft=L,this.subject=this.error=void 0,this.changed())}set(V){Object.assign(this,V),this.changed()}async save(V,C){let L=this.draft;if(L.flow_id&&!this.dirty){this.close();return}if(!Object.values(L.nodes).some(t=>g(t).starts)){this.set({error:l(V.language,"new_flow_help")});return}let{flow_id:M,properties:e}=L,r={nodes:this.changedNodes(),properties:e,...C&&{layout:C}};return this.leaving=!1,this.send(V,"edit_failed",async()=>{if(!M)return(await V.callWS({type:"flow/create",...r})).flow_id;await V.callWS({type:"flow/save",flow_id:M,version:this.version,...r}),this.saved=!0})}async remove(V){let{flow_id:C}=this.draft;return this.deleting=!1,await this.send(V,"delete_failed",async()=>(await V.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}changedNodes(){let V=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:L,config:M}])=>[C,M===V[C]?.config?{links:L}:{links:L,settings:M}]))}async send(V,C,L){this.saving=!0,this.error=void 0,this.changed();try{return await L()}catch(M){this.saving=!1,this.error=l(V.language,C,{error:I(M)}),this.changed();return}}};function T(H,V=!1){history[V?"replaceState":"pushState"](null,"",H),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:V}}))}function H7(H,V){H.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:V},bubbles:!0,composed:!0}))}var V7={label:"edit",icon:K5,run:H=>H.edit()};var L7=[[V7]];function _1(H,V=""){if(Array.isArray(H))return H.length?H.map(C=>{let L=_1(C,`${V}  `);return`${V}- ${L.trimStart()}`}).join(`
`):"[]";if(b(H)){let C=Object.entries(H);return C.length?C.map(([L,M])=>Array.isArray(M)&&M.length||b(M)&&Object.keys(M).length?`${V}${L}:
${_1(M,`${V}  `)}`:`${V}${L}: ${_1(M)}`.trimEnd()).join(`
`):"{}"}return H==null?"":typeof H=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(H)?JSON.stringify(H):H:String(H)}var Y=class extends Z{constructor(){super(...arguments);this.id=""}_text(C,L={}){return l(this.hass.language,C,L)}render(){let{id:C,node:L,run:M}=this,e=M?.steps.filter(o=>o.node===C)??[],r=M?.visits[C]??0,t=Object.fromEntries(Object.entries(e.at(-1)?.details??{}).map(([o,A])=>[o||C,A]));return i`
      <section class="card">
        <h2>${F(C,L)}</h2>
        <p class="hint">
          ${this._text(g(L).label)}${L.enabled?"":` \xB7 ${this._text("disabled")}`}
          ${K1(this.hass,L)?i`· ${K1(this.hass,L)}`:m}
        </p>
        ${M?i`<p class="happened">${c2(this.hass,C,L,M)}</p>`:m}
        ${r>1?i`
              <p class="hint">${this._text("times",{count:r})}. ${this._text("last_visits")}:</p>
              <ul>
                ${e.slice(-5).reverse().map(o=>i`
                    <li>${D(this.hass,o.started)} · ${Y2(this.hass,L,o)}</li>
                  `)}
              </ul>
            `:m}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${_1({[C]:L.config})}</pre>
          ${Object.keys(t).length?i`<h3>${this._text("measured")}</h3><pre>${_1(t)}</pre>`:m}
        </details>
      </section>
    `}};Y.styles=[P,L1,w1],d([x({attribute:!1})],Y.prototype,"hass",2),d([x({attribute:!1})],Y.prototype,"node",2),d([x({attribute:!1})],Y.prototype,"run",2),d([x()],Y.prototype,"id",2),Y=d([h("flow-details")],Y);var M7={shows:({node:H})=>H!==void 0,render:({hass:H,flow:V,runs:C,node:L})=>i`
    <flow-details .hass=${H} .id=${L} .node=${V.nodes[L]} .run=${C.chosen}>
    </flow-details>
  `};var e7={shows:H=>!!H.error,render:H=>i`<section class="card error" role="alert">${H.error}</section>`};var U=class extends Z{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,L={}){return l(this.hass.language,C,L)}_tell(C,L){this.dispatchEvent(new CustomEvent(C,{detail:L}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>g(this.flow.nodes[C]).starts)}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,L=this.hass.states[C.entity_id]?.state,M=this._starts;return i`
      <section class="card">
        <div class="start">
          ${M.length>1?i`
                <select aria-label=${this._text("start_from")}
                  @change=${e=>{this._start=e.target.value}}>
                  ${M.map(e=>i`
                      <option value=${e} ?selected=${e===this._start}>
                        ${F(e,C.nodes[e])}
                      </option>
                    `)}
                </select>
              `:m}
          <button class="main" ?disabled=${L==="unavailable"} @click=${this._go}>
            ${u(g1)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
        ${this.runs.length?i`
              <div class="runs">${this.runs.map(e=>this._runRow(e))}</div>
              <p class="hint">${this._text(this.picked?"runs_help":"pick_node")}</p>
            `:i`<p class="hint">${this._text("no_runs")}</p>`}
      </section>
    `}_runRow(C){return i`
      <button class="run" aria-pressed=${C===this.chosen?"true":"false"}
        @click=${()=>this._tell("run-chosen",C)}>
        <span class="outcome-${C.outcome}">${u(y1[C.outcome])}</span>
        <span class="when">${D(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${X2(this.hass,C)?i`· ${X2(this.hass,C)}`:m}
        </span>
        ${C.error?i`<span class="error">${C.error}</span>`:m}
      </button>
    `}};U.styles=[P,L1,w1],d([x({attribute:!1})],U.prototype,"hass",2),d([x({attribute:!1})],U.prototype,"flow",2),d([x({attribute:!1})],U.prototype,"runs",2),d([x({attribute:!1})],U.prototype,"chosen",2),d([x({type:Boolean})],U.prototype,"picked",2),d([f()],U.prototype,"_start",2),U=d([h("flow-runs")],U);var r7={render:H=>i`
    <flow-runs
      .hass=${H.hass}
      .flow=${H.flow}
      .runs=${H.runs.all}
      .chosen=${H.runs.chosen}
      .picked=${H.node!==void 0}
      @run-chosen=${V=>H.runs.choose(V.detail)}
      @started=${()=>H.runs.chooseLatest()}
    ></flow-runs>
  `};var t7=[e7,M7,r7];var _2=class{constructor(V){this.all=[];this.choice="latest";this.flowId="";this.changed=V}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(V=>V.run_id===this.choice)}get running(){return this.all.some(V=>!V.finished)}choose(V){let C=V===this.all[0];this.choice=V===this.chosen?"none":C?"latest":V.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(V){this.flowId=V,this.all=[],this.chooseLatest()}start(V){this.hass=V,this.unsubscribe=V.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this.soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(V=>V()).catch(()=>{}),this.unsubscribe=void 0}async load(V=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let L=await V.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=L,this.changed()}catch{return}this.unsubscribe&&this.running&&this.soon(1e3)}}soon(V=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},V)}};var $=class extends Z{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._selected=[];this._changes=0;this._session=new T2(()=>this._changes++);this._runs=new _2(()=>this._changes++);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let L=C.get("hass"),M=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(e=>e.config.entity_id??[])];return!L||L.language!==this.hass.language||L.locale!==this.hass.locale||M.some(e=>L.states[e]!==this.hass.states[e])}willUpdate(C){let L=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._selected=[],L.close(),this.flow.flow_id||L.create(this.flow,this._text("new_flow"),this.narrow?null:{})),L.close(!0),this._runs.load(this.hass));let{nodes:M}=L.draft??this.flow,e=this._selected.filter(r=>M[r]);this._selected=L.draft?e:e.slice(0,1)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():T(this.base)}async _save(){let C=this.narrow?this._session.draft.layout:this._canvas.places,L=await this._session.save(this.hass,C);L&&T(`${this.base}/${encodeURIComponent(L)}`,!0)}async _delete(){await this._session.remove(this.hass)&&T(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _select(C){this._selected=C,await this.updateComplete,await this._canvas.updateComplete;let L=this._selected.at(-1);L&&this._canvas.show(L)}_link(C,L){this._session.change(b2(this._session.draft,C,L))}_editContext(C){return{hass:this.hass,session:this._session,draft:C,flow:this.flow,running:this._runs.running,narrow:this.narrow,selected:this._selected,select:L=>{this._select(L)},arrange:()=>{this._arrange()},leave:()=>this._leave(),remove:()=>{this._delete()},notify:L=>H7(this,L),text:(L,M)=>this._text(L,M)}}get _viewContext(){return{hass:this.hass,flow:this.flow,runs:this._runs,node:this._selected[0],error:this._session.error,edit:()=>this._edit()}}_toggle(C){let L=C.target.checked;this.hass.callService("flow",L?"turn_on":"turn_off",{},{entity_id:this.flow.entity_id})}render(){let{draft:C}=this._session,L=C&&this._editContext(C);return i`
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
            @node-selected=${M=>{this._selected=M.detail}}
            @nodes-moved=${({detail:M})=>this._session.change(V5(C,M),`move ${Object.keys(M)}`)}
            @connected=${M=>this._link(M.detail,!0)}
            @disconnected=${M=>this._link(M.detail,!1)}
          ></flow-canvas>
          ${L?i`
                <div class="toolbar card">
                  <flow-actions .language=${this.hass.language} .groups=${y0}
                    .context=${L} .disabled=${this._session.saving}></flow-actions>
                </div>
              `:m}
        </div>
        <aside class=${C?"wide":""}>
          ${L?i`
                <flow-cards .cards=${C7} .context=${L} .narrow=${this.narrow}>
                </flow-cards>
              `:i`<flow-cards .cards=${t7} .context=${this._viewContext}></flow-cards>`}
        </aside>
      </main>
    `}_editHeader(C){let{saving:L}=this._session;return i`
      <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
        ?disabled=${L} @click=${this._cancel}>
        ${u(C1)}
      </button>
      <h1>${this._text("edit_title",{name:C.alias})}</h1>
      <button class="main" ?disabled=${L||this._session.outdated(this.flow)} @click=${this._save}>
        ${this._text("save")}
      </button>
    `}_viewHeader(){let C=this.flow,L=this.hass.states[C.entity_id]?.state;return i`
      <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
        @click=${()=>T(this.base)}>
        ${u(n2)}
      </button>
      <h1>${C.alias}</h1>
      <flow-actions .language=${this.hass.language} .groups=${L7}
        .context=${this._viewContext}></flow-actions>
      <label class="switch">
        <input type="checkbox" role="switch" .checked=${L==="on"}
          ?disabled=${L!=="on"&&L!=="off"}
          aria-label=${this._text("switch",{name:C.alias})}
          @change=${this._toggle} />
        <span class="track"></span>
      </label>
    `}};$.styles=[P,L1,O`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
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
    `],d([x({attribute:!1})],$.prototype,"hass",2),d([x({attribute:!1})],$.prototype,"flow",2),d([x()],$.prototype,"base",2),d([x({type:Boolean,reflect:!0})],$.prototype,"narrow",2),d([f()],$.prototype,"_selected",2),d([f()],$.prototype,"_changes",2),d([i2("flow-canvas")],$.prototype,"_canvas",2),$=d([h("flow-view")],$);var d1={new:"-/new",import:"-/import"};var p4={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},o7=H=>H===`/${d1.new}`,i7={shows:({path:H,flow:V})=>o7(H)||!!V,render:({hass:H,base:V,narrow:C,path:L,flow:M})=>i`
    <flow-view .hass=${H} .flow=${o7(L)?p4:M} .base=${V}
      .narrow=${C}></flow-view>
  `};var _=class extends Z{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,L={}){return l(this.hass.language,C,L)}shouldUpdate(C){return C.size>1||!C.has("hass")||!this.hasUpdated}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){this._error=I(C)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let L=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let M={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:L.nodes,layout:null,last_run:null};this._preview={flow:M,yaml:L.yaml}}catch(L){this._chosen===C&&(this._error=I(L))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});T(`${this.base}/${encodeURIComponent(C)}`)}catch(C){this._error=I(C)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):T(this.base)}render(){return i`
      <header>
        <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
          @click=${this._back}>
          ${u(n2)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,L=this._search.trim().toLowerCase(),M=C?.filter(e=>e.name.toLowerCase().includes(L));return i`
      <main class="list">
        ${this._error?i`<p class="error" role="alert">${this._text("convert_failed",{error:this._error})}</p>`:m}
        ${C?C.length?i`
                <p>${this._text("convert_help")}</p>
                <input type="search" .value=${this._search}
                  placeholder=${this._text("convert_search")}
                  aria-label=${this._text("convert_search")}
                  @input=${e=>{this._search=e.target.value}} />
                ${M.length?i`<div class="card">${M.map(e=>this._row(e))}</div>`:i`<p>${this._text("convert_nothing")}</p>`}
              `:i`<p>${this._text("convert_none")}</p>`:i`<p>${this._error?m:this._text("loading")}</p>`}
      </main>
    `}_row(C){return i`
      <button class="row" ?disabled=${!!C.problem} @click=${()=>this._choose(C)}>
        <span>${C.name}</span>
        ${C.problem?i`<small>${this._text("convert_cannot",{error:C.problem})}</small>`:m}
      </button>
    `}_renderChosen(){let C=this._preview;return i`
      ${C?i`
            <flow-canvas .hass=${this.hass} .flow=${C.flow} .narrow=${this.narrow}></flow-canvas>
          `:i`<div class="space">${this._error?m:this._text("loading")}</div>`}
      <footer>
        ${this._error?i`<p class="error" role="alert">${this._text("convert_failed",{error:this._error})}</p>`:m}
        <p>${this._text("convert_warning")}</p>
        <button class="main" ?disabled=${!C||this._busy} @click=${this._add}>
          ${this._text("convert_add")}
        </button>
        ${C?i`
              <details>
                <summary>YAML</summary>
                <pre>${C.yaml}</pre>
              </details>
            `:m}
      </footer>
    `}};_.styles=[P,O`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px)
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
    `],d([x({attribute:!1})],_.prototype,"hass",2),d([x()],_.prototype,"base",2),d([x({type:Boolean,reflect:!0})],_.prototype,"narrow",2),d([f()],_.prototype,"_automations",2),d([f()],_.prototype,"_search",2),d([f()],_.prototype,"_chosen",2),d([f()],_.prototype,"_preview",2),d([f()],_.prototype,"_error",2),d([f()],_.prototype,"_busy",2),_=d([h("flow-import")],_);var a7={shows:({path:H})=>H===`/${d1.import}`,render:({hass:H,base:V,narrow:C})=>i`<flow-import .hass=${H} .base=${V} .narrow=${C}></flow-import>`};var A7={label:"convert",icon:U5,run:({base:H})=>T(`${H}/${d1.import}`)};var d7={label:"new_flow",icon:m2,run:({base:H})=>T(`${H}/${d1.new}`)};var n7={label:"reload",icon:X5,run:({hass:H})=>{H.callService("flow","reload")}};var p7=[[d7,A7,n7]];var N=class extends Z{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1}_text(C,L={}){return l(this.hass.language,C,L)}render(){return i`
      <header>
        <button class="round menu" aria-label="Menu"
          @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>
          ${u(z5)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions .language=${this.hass.language} .groups=${p7} .context=${this}>
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return i`<p class="message">${this._text("load_failed",{error:this.error})}</p>`;if(!this.data||this.searching)return i`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:L}=this.data;return i`
      ${this.gone?i`<p class="message">${this._text("gone")}</p>`:m}
      ${L.map(M=>i`
          <div class="card problem" role="alert">
            <span class="outcome-error">${u(d2)}</span>
            <div>
              <strong>${this._text("problem",{name:M.name})}</strong>
              <div>${M.error}</div>
            </div>
          </div>
        `)}
      ${C.length?i`<div class="card list">${C.map(M=>this._row(M))}</div>`:i`
            <div class="empty">
              ${u(K2)}
              <h2>${this._text("no_flows")}</h2>
              <p>${this._text("no_flows_help")}</p>
            </div>
          `}
    `}_row(C){let L=`${this.base}/${encodeURIComponent(C.flow_id)}`,M=this.hass.states[C.entity_id]?.state,e=C.last_run;return i`
      <div class="row">
        <a href=${L}
          @click=${r=>{r.ctrlKey||r.metaKey||r.shiftKey||(r.preventDefault(),T(L))}}>
          <span class="outcome-${e?.outcome??"no"}">
            ${u(e?y1[e.outcome]:K2)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${M==="unavailable"?`${this._text("unavailable")} \xB7 `:m}
              ${e?`${this._text(`run_${e.outcome}`)} \xB7 ${D(this.hass,e.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${u(B5)}
        </a>
        <label class="switch">
          <input type="checkbox" role="switch" .checked=${M==="on"}
            ?disabled=${M!=="on"&&M!=="off"}
            aria-label=${this._text("switch",{name:C.alias})}
            @change=${r=>{this.hass.callService("flow",r.target.checked?"turn_on":"turn_off",{},{entity_id:C.entity_id})}} />
          <span class="track"></span>
        </label>
      </div>
    `}};N.styles=[P,O`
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
    `],d([x({attribute:!1})],N.prototype,"hass",2),d([x({attribute:!1})],N.prototype,"data",2),d([x()],N.prototype,"error",2),d([x()],N.prototype,"base",2),d([x({type:Boolean,reflect:!0})],N.prototype,"narrow",2),d([x({type:Boolean})],N.prototype,"searching",2),d([x({type:Boolean})],N.prototype,"gone",2),N=d([h("flow-list")],N);var m7={shows:()=>!0,render:({hass:H,data:V,error:C,base:L,narrow:M,searching:e,gone:r})=>i`
    <flow-list .hass=${H} .data=${V} .error=${C} .base=${L} .narrow=${M}
      .searching=${e} .gone=${r}></flow-list>
  `};var l7=[a7,i7,m7];var G=class extends Z{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(L=>L()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){this._connect()}_connect(){let{connection:C}=this.hass,L=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(L,"flows_reloaded"),C.subscribeMessage(L,{type:"flow/subscribe"})],this._load()}_changed(C,L){return C.states[L.entity_id]!==this.hass.states[L.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let L=C.get("hass");return!L||L.language!==this.hass.language||!this._data||this._data.flows.some(M=>this._changed(L,M))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),L=new Map(this._data?.flows.map(M=>[M.flow_id,M]));for(let M of C.flows){let e=L.get(M.flow_id);e&&JSON.stringify(e.nodes)===JSON.stringify(M.nodes)&&(M.nodes=e.nodes)}this._data=C,this._error=void 0}catch(C){this._error=I(C)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(L=>L.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(this._gone=C)})}render(){let C=this._open,L={hass:this.hass,narrow:this.narrow,base:this._base,path:this.route?.path??"",flow:this._find(C),data:this._data,error:this._error,searching:!!C&&C!==this._gone,gone:!!C&&C===this._gone};return l7.find(M=>M.shows(L)).render(L)}};G.styles=O`
    :host {
      display: block;
      height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      overflow: auto;
      background: var(--primary-background-color, #fafafa);
    }
  `,d([x({attribute:!1})],G.prototype,"hass",2),d([x({type:Boolean,reflect:!0})],G.prototype,"narrow",2),d([x({attribute:!1})],G.prototype,"route",2),d([f()],G.prototype,"_data",2),d([f()],G.prototype,"_error",2),d([f()],G.prototype,"_gone",2),G=d([h("flow-panel")],G);export{G as FlowPanel};
