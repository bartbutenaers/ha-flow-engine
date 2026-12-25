// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).
var s3=Object.defineProperty;var Z3=Object.getOwnPropertyDescriptor;var n=(L,H,C,V)=>{for(var M=V>1?void 0:V?Z3(H,C):H,r=L.length-1,e;r>=0;r--)(e=L[r])&&(M=(V?e(H,C,M):e(M))||M);return V&&M&&s3(H,C,M),M};var U1=globalThis,z1=U1.ShadowRoot&&(U1.ShadyCSS===void 0||U1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,u2=Symbol(),N2=new WeakMap,h1=class{constructor(H,C,V){if(this._$cssResult$=!0,V!==u2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=H,this.t=C}get styleSheet(){let H=this.o,C=this.t;if(z1&&H===void 0){let V=C!==void 0&&C.length===1;V&&(H=N2.get(C)),H===void 0&&((this.o=H=new CSSStyleSheet).replaceSync(this.cssText),V&&N2.set(C,H))}return H}toString(){return this.cssText}},W2=L=>new h1(typeof L=="string"?L:L+"",void 0,u2),O=(L,...H)=>{let C=L.length===1?L[0]:H.reduce((V,M,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+L[r+1],L[0]);return new h1(C,L,u2)},I2=(L,H)=>{if(z1)L.adoptedStyleSheets=H.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of H){let V=document.createElement("style"),M=U1.litNonce;M!==void 0&&V.setAttribute("nonce",M),V.textContent=C.cssText,L.appendChild(V)}},S2=z1?L=>L:L=>L instanceof CSSStyleSheet?(H=>{let C="";for(let V of H.cssRules)C+=V.cssText;return W2(C)})(L):L;var{is:u3,defineProperty:S3,getOwnPropertyDescriptor:c3,getOwnPropertyNames:h3,getOwnPropertySymbols:f3,getPrototypeOf:g3}=Object,G1=globalThis,U2=G1.trustedTypes,O3=U2?U2.emptyScript:"",k3=G1.reactiveElementPolyfillSupport,f1=(L,H)=>L,g1={toAttribute(L,H){switch(H){case Boolean:L=L?O3:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,H){let C=L;switch(H){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},Q1=(L,H)=>!u3(L,H),z2={attribute:!0,type:String,converter:g1,reflect:!1,useDefault:!1,hasChanged:Q1};Symbol.metadata??=Symbol("metadata"),G1.litPropertyMetadata??=new WeakMap;var j=class extends HTMLElement{static addInitializer(H){this._$Ei(),(this.l??=[]).push(H)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(H,C=z2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(H)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(H,C),!C.noAccessor){let V=Symbol(),M=this.getPropertyDescriptor(H,V,C);M!==void 0&&S3(this.prototype,H,M)}}static getPropertyDescriptor(H,C,V){let{get:M,set:r}=c3(this.prototype,H)??{get(){return this[C]},set(e){this[C]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(H,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(H){return this.elementProperties.get(H)??z2}static _$Ei(){if(this.hasOwnProperty(f1("elementProperties")))return;let H=g3(this);H.finalize(),H.l!==void 0&&(this.l=[...H.l]),this.elementProperties=new Map(H.elementProperties)}static finalize(){if(this.hasOwnProperty(f1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f1("properties"))){let C=this.properties,V=[...h3(C),...f3(C)];for(let M of V)this.createProperty(M,C[M])}let H=this[Symbol.metadata];if(H!==null){let C=litPropertyMetadata.get(H);if(C!==void 0)for(let[V,M]of C)this.elementProperties.set(V,M)}this._$Eh=new Map;for(let[C,V]of this.elementProperties){let M=this._$Eu(C,V);M!==void 0&&this._$Eh.set(M,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(H){let C=[];if(Array.isArray(H)){let V=new Set(H.flat(1/0).reverse());for(let M of V)C.unshift(S2(M))}else H!==void 0&&C.push(S2(H));return C}static _$Eu(H,C){let V=C.attribute;return V===!1?void 0:typeof V=="string"?V:typeof H=="string"?H.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(H=>this.enableUpdating=H),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(H=>H(this))}addController(H){(this._$EO??=new Set).add(H),this.renderRoot!==void 0&&this.isConnected&&H.hostConnected?.()}removeController(H){this._$EO?.delete(H)}_$E_(){let H=new Map,C=this.constructor.elementProperties;for(let V of C.keys())this.hasOwnProperty(V)&&(H.set(V,this[V]),delete this[V]);H.size>0&&(this._$Ep=H)}createRenderRoot(){let H=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return I2(H,this.constructor.elementStyles),H}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(H=>H.hostConnected?.())}enableUpdating(H){}disconnectedCallback(){this._$EO?.forEach(H=>H.hostDisconnected?.())}attributeChangedCallback(H,C,V){this._$AK(H,V)}_$ET(H,C){let V=this.constructor.elementProperties.get(H),M=this.constructor._$Eu(H,V);if(M!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:g1).toAttribute(C,V.type);this._$Em=H,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(H,C){let V=this.constructor,M=V._$Eh.get(H);if(M!==void 0&&this._$Em!==M){let r=V.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:g1;this._$Em=M;let t=e.fromAttribute(C,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(H,C,V,M=!1,r){if(H!==void 0){let e=this.constructor;if(M===!1&&(r=this[H]),V??=e.getPropertyOptions(H),!((V.hasChanged??Q1)(r,C)||V.useDefault&&V.reflect&&r===this._$Ej?.get(H)&&!this.hasAttribute(e._$Eu(H,V))))return;this.C(H,C,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(H,C,{useDefault:V,reflect:M,wrapped:r},e){V&&!(this._$Ej??=new Map).has(H)&&(this._$Ej.set(H,e??C??this[H]),r!==!0||e!==void 0)||(this._$AL.has(H)||(this.hasUpdated||V||(C=void 0),this._$AL.set(H,C)),M===!0&&this._$Em!==H&&(this._$Eq??=new Set).add(H))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let H=this.scheduleUpdate();return H!=null&&await H,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[M,r]of V){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let H=!1,C=this._$AL;try{H=this.shouldUpdate(C),H?(this.willUpdate(C),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(C)):this._$EM()}catch(V){throw H=!1,this._$EM(),V}H&&this._$AE(C)}willUpdate(H){}_$AE(H){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(H)),this.updated(H)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(H){return!0}update(H){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(H){}firstUpdated(H){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[f1("elementProperties")]=new Map,j[f1("finalized")]=new Map,k3?.({ReactiveElement:j}),(G1.reactiveElementVersions??=[]).push("2.1.2");var h2=globalThis,G2=L=>L,K1=h2.trustedTypes,Q2=K1?K1.createPolicy("lit-html",{createHTML:L=>L}):void 0,f2="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,g2="?"+q,w3=`<${g2}>`,e1=document,k1=()=>e1.createComment(""),w1=L=>L===null||typeof L!="object"&&typeof L!="function",O2=Array.isArray,J2=L=>O2(L)||typeof L?.[Symbol.iterator]=="function",c2=`[ 	
\f\r]`,O1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,K2=/-->/g,j2=/>/g,M1=RegExp(`>|${c2}(?:([^\\s"'>=/]+)(${c2}*=${c2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),q2=/'/g,X2=/"/g,C5=/^(?:script|style|textarea|title)$/i,k2=L=>(H,...C)=>({_$litType$:L,strings:H,values:C}),a=k2(1),J=k2(2),A0=k2(3),$=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Y2=new WeakMap,r1=e1.createTreeWalker(e1,129);function H5(L,H){if(!O2(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return Q2!==void 0?Q2.createHTML(H):H}var V5=(L,H)=>{let C=L.length-1,V=[],M,r=H===2?"<svg>":H===3?"<math>":"",e=O1;for(let t=0;t<C;t++){let i=L[t],A,p,o=-1,x=0;for(;x<i.length&&(e.lastIndex=x,p=e.exec(i),p!==null);)x=e.lastIndex,e===O1?p[1]==="!--"?e=K2:p[1]!==void 0?e=j2:p[2]!==void 0?(C5.test(p[2])&&(M=RegExp("</"+p[2],"g")),e=M1):p[3]!==void 0&&(e=M1):e===M1?p[0]===">"?(e=M??O1,o=-1):p[1]===void 0?o=-2:(o=e.lastIndex-p[2].length,A=p[1],e=p[3]===void 0?M1:p[3]==='"'?X2:q2):e===X2||e===q2?e=M1:e===K2||e===j2?e=O1:(e=M1,M=void 0);let d=e===M1&&L[t+1].startsWith("/>")?" ":"";r+=e===O1?i+w3:o>=0?(V.push(A),i.slice(0,o)+f2+i.slice(o)+q+d):i+q+(o===-2?t:d)}return[H5(L,r+(L[C]||"<?>")+(H===2?"</svg>":H===3?"</math>":"")),V]},y1=class L{constructor({strings:H,_$litType$:C},V){let M;this.parts=[];let r=0,e=0,t=H.length-1,i=this.parts,[A,p]=V5(H,C);if(this.el=L.createElement(A,V),r1.currentNode=this.el.content,C===2||C===3){let o=this.el.content.firstChild;o.replaceWith(...o.childNodes)}for(;(M=r1.nextNode())!==null&&i.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let o of M.getAttributeNames())if(o.endsWith(f2)){let x=p[e++],d=M.getAttribute(o).split(q),s=/([.?@])?(.*)/.exec(x);i.push({type:1,index:r,name:s[2],strings:d,ctor:s[1]==="."?q1:s[1]==="?"?X1:s[1]==="@"?Y1:i1}),M.removeAttribute(o)}else o.startsWith(q)&&(i.push({type:6,index:r}),M.removeAttribute(o));if(C5.test(M.tagName)){let o=M.textContent.split(q),x=o.length-1;if(x>0){M.textContent=K1?K1.emptyScript:"";for(let d=0;d<x;d++)M.append(o[d],k1()),r1.nextNode(),i.push({type:2,index:++r});M.append(o[x],k1())}}}else if(M.nodeType===8)if(M.data===g2)i.push({type:2,index:r});else{let o=-1;for(;(o=M.data.indexOf(q,o+1))!==-1;)i.push({type:7,index:r}),o+=q.length-1}r++}}static createElement(H,C){let V=e1.createElement("template");return V.innerHTML=H,V}};function t1(L,H,C=L,V){if(H===$)return H;let M=V!==void 0?C._$Co?.[V]:C._$Cl,r=w1(H)?void 0:H._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(L),M._$AT(L,C,V)),V!==void 0?(C._$Co??=[])[V]=M:C._$Cl=M),M!==void 0&&(H=t1(L,M._$AS(L,H.values),M,V)),H}var j1=class{constructor(H,C){this._$AV=[],this._$AN=void 0,this._$AD=H,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(H){let{el:{content:C},parts:V}=this._$AD,M=(H?.creationScope??e1).importNode(C,!0);r1.currentNode=M;let r=r1.nextNode(),e=0,t=0,i=V[0];for(;i!==void 0;){if(e===i.index){let A;i.type===2?A=new m1(r,r.nextSibling,this,H):i.type===1?A=new i.ctor(r,i.name,i.strings,this,H):i.type===6&&(A=new J1(r,this,H)),this._$AV.push(A),i=V[++t]}e!==i?.index&&(r=r1.nextNode(),e++)}return r1.currentNode=e1,M}p(H){let C=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(H,V,C),C+=V.strings.length-2):V._$AI(H[C])),C++}},m1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(H,C,V,M){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=H,this._$AB=C,this._$AM=V,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let H=this._$AA.parentNode,C=this._$AM;return C!==void 0&&H?.nodeType===11&&(H=C.parentNode),H}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(H,C=this){H=t1(this,H,C),w1(H)?H===m||H==null||H===""?(this._$AH!==m&&this._$AR(),this._$AH=m):H!==this._$AH&&H!==$&&this._(H):H._$litType$!==void 0?this.$(H):H.nodeType!==void 0?this.T(H):J2(H)?this.k(H):this._(H)}O(H){return this._$AA.parentNode.insertBefore(H,this._$AB)}T(H){this._$AH!==H&&(this._$AR(),this._$AH=this.O(H))}_(H){this._$AH!==m&&w1(this._$AH)?this._$AA.nextSibling.data=H:this.T(e1.createTextNode(H)),this._$AH=H}$(H){let{values:C,_$litType$:V}=H,M=typeof V=="number"?this._$AC(H):(V.el===void 0&&(V.el=y1.createElement(H5(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===M)this._$AH.p(C);else{let r=new j1(M,this),e=r.u(this.options);r.p(C),this.T(e),this._$AH=r}}_$AC(H){let C=Y2.get(H.strings);return C===void 0&&Y2.set(H.strings,C=new y1(H)),C}k(H){O2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,V,M=0;for(let r of H)M===C.length?C.push(V=new L(this.O(k1()),this.O(k1()),this,this.options)):V=C[M],V._$AI(r),M++;M<C.length&&(this._$AR(V&&V._$AB.nextSibling,M),C.length=M)}_$AR(H=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);H!==this._$AB;){let V=G2(H).nextSibling;G2(H).remove(),H=V}}setConnected(H){this._$AM===void 0&&(this._$Cv=H,this._$AP?.(H))}},i1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(H,C,V,M,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=H,this.name=C,this._$AM=M,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=m}_$AI(H,C=this,V,M){let r=this.strings,e=!1;if(r===void 0)H=t1(this,H,C,0),e=!w1(H)||H!==this._$AH&&H!==$,e&&(this._$AH=H);else{let t=H,i,A;for(H=r[0],i=0;i<r.length-1;i++)A=t1(this,t[V+i],C,i),A===$&&(A=this._$AH[i]),e||=!w1(A)||A!==this._$AH[i],A===m?H=m:H!==m&&(H+=(A??"")+r[i+1]),this._$AH[i]=A}e&&!M&&this.j(H)}j(H){H===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,H??"")}},q1=class extends i1{constructor(){super(...arguments),this.type=3}j(H){this.element[this.name]=H===m?void 0:H}},X1=class extends i1{constructor(){super(...arguments),this.type=4}j(H){this.element.toggleAttribute(this.name,!!H&&H!==m)}},Y1=class extends i1{constructor(H,C,V,M,r){super(H,C,V,M,r),this.type=5}_$AI(H,C=this){if((H=t1(this,H,C,0)??m)===$)return;let V=this._$AH,M=H===m&&V!==m||H.capture!==V.capture||H.once!==V.once||H.passive!==V.passive,r=H!==m&&(V===m||M);M&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,H),this._$AH=H}handleEvent(H){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,H):this._$AH.handleEvent(H)}},J1=class{constructor(H,C,V){this.element=H,this.type=6,this._$AN=void 0,this._$AM=C,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(H){t1(this,H)}},L5={M:f2,P:q,A:g2,C:1,L:V5,R:j1,D:J2,V:t1,I:m1,H:i1,N:X1,U:Y1,B:q1,F:J1},y3=h2.litHtmlPolyfillSupport;y3?.(y1,m1),(h2.litHtmlVersions??=[]).push("3.3.3");var M5=(L,H,C)=>{let V=C?.renderBefore??H,M=V._$litPart$;if(M===void 0){let r=C?.renderBefore??null;V._$litPart$=M=new m1(H.insertBefore(k1(),r),r,void 0,C??{})}return M._$AI(L),M};var w2=globalThis,u=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let H=super.createRenderRoot();return this.renderOptions.renderBefore??=H.firstChild,H}update(H){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(H),this._$Do=M5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $}};u._$litElement$=!0,u.finalized=!0,w2.litElementHydrateSupport?.({LitElement:u});var b3=w2.litElementPolyfillSupport;b3?.({LitElement:u});(w2.litElementVersions??=[]).push("4.2.2");var f=L=>(H,C)=>{C!==void 0?C.addInitializer(()=>{customElements.define(L,H)}):customElements.define(L,H)};var B3={attribute:!0,type:String,converter:g1,reflect:!1,hasChanged:Q1},P3=(L=B3,H,C)=>{let{kind:V,metadata:M}=C,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),V==="setter"&&((L=Object.create(L)).wrapped=!0),r.set(C.name,L),V==="accessor"){let{name:e}=C;return{set(t){let i=H.get.call(this);H.set.call(this,t),this.requestUpdate(e,i,L,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,L,t),t}}}if(V==="setter"){let{name:e}=C;return function(t){let i=this[e];H.call(this,t),this.requestUpdate(e,i,L,!0,t)}}throw Error("Unsupported decorator location: "+V)};function v(L){return(H,C)=>typeof C=="object"?P3(L,H,C):((V,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(M,r):void 0})(L,H,C)}function h(L){return v({...L,state:!0,attribute:!1})}var o1=(L,H,C)=>(C.configurable=!0,C.enumerable=!0,Reflect.decorate&&typeof H!="object"&&Object.defineProperty(L,H,C),C);function C2(L,H){return(C,V,M)=>{let r=e=>e.renderRoot?.querySelector(L)??null;if(H){let{get:e,set:t}=typeof V=="object"?C:M??(()=>{let i=Symbol();return{get(){return this[i]},set(A){this[i]=A}}})();return o1(C,V,{get(){let i=e.call(this);return i===void 0&&(i=r(this),(i!==null||this.hasUpdated)&&t.call(this,i)),i}})}return o1(C,V,{get(){return r(this)}})}}var y2={flows:"Flows",reload:"Reload flows.yaml",loading:"Loading\u2026",load_failed:"The flows cannot be loaded: {error}",no_flows:"There are no flows yet",no_flows_help:"Make one with the plus above, or turn an automation into a flow.",problem:"{name} is not loaded",back:"Back to all flows",gone:"This flow does not exist (anymore).",on:"On",off:"Off",unavailable:"Unavailable",switch:"Turn {name} on or off",start:"Start",start_from:"Start from",never_run:"Has not run yet",runs:"Last runs",runs_help:"Runs are kept until Home Assistant restarts or the flow changes.",no_runs:"This flow has not run yet. Choose Start to try it.",pick_node:"Choose a node to see what happened there.",more:"More info",settings:"Settings",measured:"What Home Assistant noted",zoom_in:"Zoom in",zoom_out:"Zoom out",zoom_fit:"Show everything",yes:"yes",no:"no",again:"again",finished:"done",late:"too late",error:"error",times:"{count} times",last_visits:"Last visits",disabled:"Disabled",run_not_started:"Not started",run_queued:"Waiting for its turn",run_running:"Running",run_done:"Finished",run_stopped:"Stopped by the flow",run_cancelled:"Interrupted",run_error:"Failed",type_trigger:"Trigger",type_condition:"Condition",type_action:"Action",type_variables:"Variables",type_repeat:"Repeat",type_wait_for_all:"Merge",type_stop:"Stop",not_reached:"Not reached",manual:"Started by hand at {time}",became:"{name} became {state} at {time}",fired:"Triggered at {time}",yes_value:"Yes: it was {value}",yes_limits:"Yes: {value}, wanted {limits}",no_value:"No: it was {value}, wanted {wanted}",yes_plain:"Yes",no_plain:"No",no_error:"No: could not be checked. {error}",below:"below {limit}",above:"above {limit}",and:"and",done_at:"Done at {time}",failed:"Failed: {error}",waiting_since:"Waiting since {time}",busy_since:"Busy since {time}",waited:"Waited {duration}",timed_out:"Waited too long, the flow stopped",too_late:"Waited too long",round:"Round {index}",round_of:"Round {index} of {count}",round_item:"Round {index} of {count}: {item}",rounds_done:"Done after {count} times",paths_waiting:"Waiting for the other paths",paths_in:"All paths are in",stopped:"Stopped the flow",skipped:"Skipped, because it is disabled",interrupted:"Interrupted",wait:"Wait {duration}",wait_event:"Wait for a trigger",merge:"Waits for all paths",repeat_count:"{count} times",repeat_each:"For each: {items}",repeat_endless:"Counts the rounds",convert:"Convert an automation",convert_help:"Choose an automation to see it as a flow. Your automation stays as it is.",convert_search:"Search",convert_none:"There are no automations.",convert_nothing:"No automation has this name.",convert_cannot:"Cannot be converted yet: {error}",convert_failed:"This did not work: {error}",convert_add:"Add, switched off",convert_warning:"The flow is added switched off. Switch off the automation before you switch on the flow, otherwise everything happens twice.",edit:"Edit",save:"Save",cancel:"Cancel",edit_title:"Editing {name}",edit_help:"Drag a node to move it. Drag from a dot to another node to connect them. Choose a line to remove it.",edit_help_phone:"Tap a dot and then the node it leads to. Tap a line to remove it. Moving nodes works on a wide screen.",edit_busy:"This flow is running. Saving stops that.",edit_no_settings:"This version of Home Assistant cannot show the settings here. Change them in flows.yaml.",edit_tree:"\u201C{name}\u201D holds other steps. In a flow you draw that with conditions and connections.",undo:"Undo",add_node:"Add a node",add_repeat:"Repeat",remove_node:"Remove node",repeat_times:"How many times",new_flow:"New flow",new_flow_help:"Start with a trigger. Choose \u201CAdd trigger\u201D at \u201CAdd a node\u201D.",name:"Name",properties:"Flow",property_alias:"Name",property_description:"Description",property_mode:"When it starts again while it is running",property_max:"At most this many, waiting ones included",property_more:"More",property_initial_state:"After a restart of Home Assistant",property_max_exceeded:"Log a start that is refused as",property_max_steps:"Stop after this many nodes in one run",property_trigger_variables:"Values for templates in triggers",mode_single:"Do not start again",mode_restart:"Stop and start again",mode_queued:"Wait and run after it",mode_parallel:"Run at the same time",initial_state_last:"As it was before",initial_state_on:"Always on",initial_state_off:"Always off",max_exceeded_silent:"Not at all",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Warning",max_exceeded_error:"Error",max_exceeded_critical:"Critical",delete_flow:"Delete flow",delete_sure:"Delete \u201C{name}\u201D? This cannot be undone.",delete_yes:"Delete",delete_failed:"Not deleted: {error}",edit_changed:"This flow was changed somewhere else. Choose Cancel and start again.",edit_failed:"Not saved: {error}",edit_leave:"Your changes are not saved.",edit_discard:"Discard",edit_continue:"Keep editing",arrange:"Arrange",connect:"{name}: connect \u201C{port}\u201D",connect_to:"Choose the node that comes after {name}",connections:"Leads to",connections_none:"This node leads nowhere yet.",disconnect:"Remove the connection to {name}",port_next:"next"};var r5={flows:"Flows",reload:"flows.yaml herladen",loading:"Laden\u2026",load_failed:"De flows kunnen niet geladen worden: {error}",no_flows:"Er zijn nog geen flows",no_flows_help:"Maak er een met de plus hierboven, of zet een automatisering om naar een flow.",problem:"{name} is niet geladen",back:"Terug naar alle flows",gone:"Deze flow bestaat niet (meer).",on:"Aan",off:"Uit",unavailable:"Niet beschikbaar",switch:"{name} aan- of uitzetten",start:"Starten",start_from:"Starten vanaf",never_run:"Nog niet gestart",runs:"Laatste keren",runs_help:"Dit blijft bewaard tot Home Assistant herstart of de flow verandert.",no_runs:"Deze flow is nog niet gestart. Kies Starten om hem te proberen.",pick_node:"Kies een node om te zien wat daar gebeurde.",more:"Meer info",settings:"Instellingen",measured:"Wat Home Assistant noteerde",zoom_in:"Inzoomen",zoom_out:"Uitzoomen",zoom_fit:"Alles tonen",yes:"ja",no:"nee",again:"opnieuw",finished:"klaar",late:"te laat",error:"fout",times:"{count} keer",last_visits:"Laatste keren",disabled:"Uitgeschakeld",run_not_started:"Niet gestart",run_queued:"Wacht op zijn beurt",run_running:"Bezig",run_done:"Klaar",run_stopped:"Gestopt door de flow",run_cancelled:"Onderbroken",run_error:"Mislukt",type_trigger:"Trigger",type_condition:"Conditie",type_action:"Actie",type_variables:"Variabelen",type_repeat:"Herhalen",type_wait_for_all:"Samenkomst",type_stop:"Stop",not_reached:"Niet uitgevoerd",manual:"Met de hand gestart om {time}",became:"{name} werd {state} om {time}",fired:"Afgegaan om {time}",yes_value:"Ja: het was {value}",yes_limits:"Ja: {value}, gevraagd {limits}",no_value:"Nee: het was {value}, gevraagd {wanted}",yes_plain:"Ja",no_plain:"Nee",no_error:"Nee: kon niet nagekeken worden. {error}",below:"onder {limit}",above:"boven {limit}",and:"en",done_at:"Gedaan om {time}",failed:"Mislukt: {error}",waiting_since:"Wacht sinds {time}",busy_since:"Bezig sinds {time}",waited:"{duration} gewacht",timed_out:"Te lang gewacht, de flow is gestopt",too_late:"Te lang gewacht",round:"Ronde {index}",round_of:"Ronde {index} van {count}",round_item:"Ronde {index} van {count}: {item}",rounds_done:"Klaar na {count} keer",paths_waiting:"Wacht op de andere paden",paths_in:"Alle paden zijn binnen",stopped:"Stopte de flow",skipped:"Overgeslagen, want uitgeschakeld",interrupted:"Onderbroken",wait:"{duration} wachten",wait_event:"Wachten op een trigger",merge:"Wacht op alle paden",repeat_count:"{count} keer",repeat_each:"Voor elk: {items}",repeat_endless:"Telt de rondes",convert:"Automatisering omzetten",convert_help:"Kies een automatisering om ze als flow te zien. Je automatisering blijft zoals ze is.",convert_search:"Zoeken",convert_none:"Er zijn geen automatiseringen.",convert_nothing:"Geen automatisering met deze naam.",convert_cannot:"Kan nog niet omgezet worden: {error}",convert_failed:"Dat is niet gelukt: {error}",convert_add:"Toevoegen, uitgeschakeld",convert_warning:"De flow wordt uitgeschakeld toegevoegd. Zet de automatisering uit voor je de flow aanzet, anders gebeurt alles dubbel.",edit:"Bewerken",save:"Opslaan",cancel:"Annuleren",edit_title:"{name} bewerken",edit_help:"Sleep een node om hem te verplaatsen. Sleep van een bolletje naar een andere node om ze te verbinden. Kies een lijn om ze te verwijderen.",edit_help_phone:"Tik op een bolletje en dan op de node die erna komt. Tik op een lijn om ze te verwijderen. Nodes verplaatsen kan op een breed scherm.",edit_busy:"Deze flow is bezig. Opslaan stopt dat.",edit_no_settings:"Deze versie van Home Assistant kan de instellingen hier niet tonen. Wijzig ze in flows.yaml.",edit_tree:"\u201C{name}\u201D bevat andere stappen. In een flow teken je dat met condities en verbindingen.",undo:"Ongedaan maken",add_node:"Node toevoegen",add_repeat:"Herhalen",remove_node:"Node verwijderen",repeat_times:"Hoeveel keer",new_flow:"Nieuwe flow",new_flow_help:"Begin met een trigger. Kies \u201CTrigger toevoegen\u201D bij \u201CNode toevoegen\u201D.",name:"Naam",properties:"Flow",property_alias:"Naam",property_description:"Beschrijving",property_mode:"Als hij opnieuw start terwijl hij bezig is",property_max:"Hoogstens zoveel, wachtende inbegrepen",property_more:"Meer",property_initial_state:"Na een herstart van Home Assistant",property_max_exceeded:"Een geweigerde start in het logboek zetten als",property_max_steps:"Stoppen na zoveel nodes in \xE9\xE9n keer",property_trigger_variables:"Waarden voor sjablonen in triggers",mode_single:"Niet opnieuw starten",mode_restart:"Stoppen en opnieuw beginnen",mode_queued:"Wachten en erna uitvoeren",mode_parallel:"Tegelijk uitvoeren",initial_state_last:"Zoals hij was",initial_state_on:"Altijd aan",initial_state_off:"Altijd uit",max_exceeded_silent:"Helemaal niet",max_exceeded_debug:"Debug",max_exceeded_info:"Info",max_exceeded_warning:"Waarschuwing",max_exceeded_error:"Fout",max_exceeded_critical:"Kritiek",delete_flow:"Flow verwijderen",delete_sure:"\u201C{name}\u201D verwijderen? Dit kan je niet ongedaan maken.",delete_yes:"Verwijderen",delete_failed:"Niet verwijderd: {error}",edit_changed:"Deze flow is ergens anders gewijzigd. Kies Annuleren en begin opnieuw.",edit_failed:"Niet opgeslagen: {error}",edit_leave:"Je wijzigingen zijn niet opgeslagen.",edit_discard:"Weggooien",edit_continue:"Verder bewerken",arrange:"Netjes schikken",connect:"{name}: \u201C{port}\u201D verbinden",connect_to:"Kies de node die na {name} komt",connections:"Gaat naar",connections_none:"Deze node gaat nog nergens naartoe.",disconnect:"Verbinding naar {name} verwijderen",port_next:"verder"};var _3={en:y2,nl:r5};function l(L,H,C={}){return(_3[(L??"en").split("-")[0]]??y2)[H].replace(/\{(\w+)\}/g,(M,r)=>String(C[r]??""))}var z=L=>L==null?[]:Array.isArray(L)?L:[L],b=L=>typeof L=="object"&&L!==null&&!Array.isArray(L),X=L=>String(L?.message??L);function H2(L,H){let C=L.states[String(H)]?.attributes.friendly_name;return typeof C=="string"&&C?C:String(H)}function a1(L,H,C){let V=H?L.states[H]:void 0,M=String(C);if(!V)return M;if(typeof C=="string"&&L.formatEntityState)return L.formatEntityState(V,C);let r=V.attributes.unit_of_measurement;return r?`${M} ${String(r)}`:M}function R(L,H,C=!1){let V=new Date(H),M=L.locale?.time_zone==="server"?L.config.time_zone:void 0,r=L.locale?.time_format,e={timeZone:M,hour:"2-digit",minute:"2-digit",second:"2-digit"};(r==="12"||r==="24")&&(e.hourCycle=r==="12"?"h12":"h23");let t=i=>i.toLocaleDateString("en-CA",{timeZone:M});return C&&t(V)!==t(new Date)&&(e.day="numeric",e.month="short"),new Intl.DateTimeFormat(L.language,e).format(V)}function b1(L,H){let C=(i,A)=>new Intl.NumberFormat(L.language,{style:"unit",unit:A,unitDisplay:"short",maximumFractionDigits:i<10&&A==="second"?1:0}).format(i);if(H<60)return C(H,"second");let[V,M,r]=H<3600?["minute","second",60]:["hour","minute",3600],e=Math.floor(H%r/(r/60)),t=C(Math.floor(H/r),V);return e?`${t} ${C(e,M)}`:t}var V2=L=>L.finished?(Date.parse(L.finished)-Date.parse(L.started))/1e3:0;function e5(L){if(typeof L=="number")return L;if(typeof L=="string"){let V=L.split(":").map(Number);if(V.some(Number.isNaN)||V.length>3)return;if(V.length===1)return V[0];let[M=0,r=0,e=0]=V;return M*3600+r*60+e}if(!b(L))return;let H={days:86400,hours:3600,minutes:60,seconds:1,milliseconds:.001},C=0;for(let[V,M]of Object.entries(L)){let r=Number(M)*(H[V]??NaN);if(Number.isNaN(r))return;C+=r}return C}function B1(L,H,C){let V=[];return H!==void 0&&V.push(l(L.language,"above",{limit:String(H)})),C!==void 0&&V.push(l(L.language,"below",{limit:String(C)})),V.join(` ${l(L.language,"and")} `)}var L2="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var M2="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var t5="M17,20.41L18.41,19L15,15.59L13.59,17M7.5,8H11V13.59L5.59,19L7,20.41L13,14.41V8H16.5L12,3.5";var b2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";var i5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var o5="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var A1="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var a5="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";var B2="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";var A5="M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z";var d5="M7,2V13H10V22L17,10H13L17,2H7Z";var n5="M19.5 17C19.36 17 19.24 17 19.11 17.04L17.5 13.8C17.95 13.35 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.61 9.5 15.5 9.5 15.35 9.54L13.74 6.3C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.2 9.79 5.84 10.26 6.29L8.65 9.54C8.5 9.5 8.39 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.04 13.34 6.5 13.79L4.89 17.04C4.76 17 4.64 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.63 14.46L10.26 17.71C9.79 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.8C10.45 13.35 10.75 12.71 10.75 12C10.75 11.3 10.46 10.67 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7C12.13 7 12.26 7 12.39 6.96L14 10.21C13.54 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.13 14.46L17.76 17.71C17.29 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17M4.5 20.5C3.95 20.5 3.5 20.05 3.5 19.5S3.95 18.5 4.5 18.5 5.5 18.95 5.5 19.5 5.05 20.5 4.5 20.5M13 19.5C13 20.05 12.55 20.5 12 20.5S11 20.05 11 19.5 11.45 18.5 12 18.5 13 18.95 13 19.5M7.25 12C7.25 11.45 7.7 11 8.25 11S9.25 11.45 9.25 12 8.8 13 8.25 13 7.25 12.55 7.25 12M11 4.5C11 3.95 11.45 3.5 12 3.5S13 3.95 13 4.5 12.55 5.5 12 5.5 11 5.05 11 4.5M14.75 12C14.75 11.45 15.2 11 15.75 11S16.75 11.45 16.75 12 16.3 13 15.75 13 14.75 12.55 14.75 12M19.5 20.5C18.95 20.5 18.5 20.05 18.5 19.5S18.95 18.5 19.5 18.5 20.5 18.95 20.5 19.5 20.05 20.5 19.5 20.5Z";var p5="M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z";var m5="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z";var l5="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var v5="M19,13H5V11H19V13Z";var r2="M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";var x5="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var e2="M8,5.14V19.14L19,12.14L8,5.14Z";var t2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var s5="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var Z5="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var u5="M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z";var P2="M9,2V8H11V11H5C3.89,11 3,11.89 3,13V16H1V22H7V16H5V13H11V16H9V22H15V16H13V13H19V16H17V22H23V16H21V13C21,11.89 20.11,11 19,11H13V8H15V2H9Z";var S5="M18,18H6V6H18V18Z",c5="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9";var h5="M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z";var f5="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var g5="M20.41,3C21.8,5.71 22.35,8.84 22,12C21.8,15.16 20.7,18.29 18.83,21L17.3,20C18.91,17.57 19.85,14.8 20,12C20.34,9.2 19.89,6.43 18.7,4L20.41,3M5.17,3L6.7,4C5.09,6.43 4.15,9.2 4,12C3.66,14.8 4.12,17.57 5.3,20L3.61,21C2.21,18.29 1.65,15.17 2,12C2.2,8.84 3.3,5.71 5.17,3M12.08,10.68L14.4,7.45H16.93L13.15,12.45L15.35,17.37H13.09L11.71,14L9.28,17.33H6.76L10.66,12.21L8.53,7.45H10.8L12.08,10.68Z";var i2={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},l1=L=>(...H)=>({_$litDirective$:L,values:H}),C1=class{constructor(H){}get _$AU(){return this._$AM._$AU}_$AT(H,C,V){this._$Ct=H,this._$AM=C,this._$Ci=V}_$AS(H,C){return this.update(H,C)}update(H,C){return this.render(...C)}};var P1=l1(class extends C1{constructor(L){if(super(L),L.type!==i2.ATTRIBUTE||L.name!=="class"||L.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(L){return" "+Object.keys(L).filter(H=>L[H]).join(" ")+" "}update(L,[H]){if(this.st===void 0){this.st=new Set,L.strings!==void 0&&(this.nt=new Set(L.strings.join(" ").split(/\s/).filter(V=>V!=="")));for(let V in H)H[V]&&!this.nt?.has(V)&&this.st.add(V);return this.render(H)}let C=L.element.classList;for(let V of this.st)V in H||(C.remove(V),this.st.delete(V));for(let V in H){let M=!!H[V];M===this.st.has(V)||this.nt?.has(V)||(M?(C.add(V),this.st.add(V)):(C.remove(V),this.st.delete(V)))}return $}});var{I:T3}=L5,O5=L=>L;var k5=()=>document.createComment(""),v1=(L,H,C)=>{let V=L._$AA.parentNode,M=H===void 0?L._$AB:H._$AA;if(C===void 0){let r=V.insertBefore(k5(),M),e=V.insertBefore(k5(),M);C=new T3(r,e,L,L.options)}else{let r=C._$AB.nextSibling,e=C._$AM,t=e!==L;if(t){let i;C._$AQ?.(L),C._$AM=L,C._$AP!==void 0&&(i=L._$AU)!==e._$AU&&C._$AP(i)}if(r!==M||t){let i=C._$AA;for(;i!==r;){let A=O5(i).nextSibling;O5(V).insertBefore(i,M),i=A}}}return C},H1=(L,H,C=L)=>(L._$AI(H,C),L),R3={},o2=(L,H=R3)=>L._$AH=H,w5=L=>L._$AH,a2=L=>{L._$AR(),L._$AA.remove()};var y5=(L,H,C)=>{let V=new Map;for(let M=H;M<=C;M++)V.set(L[M],M);return V},b5=l1(class extends C1{constructor(L){if(super(L),L.type!==i2.CHILD)throw Error("repeat() can only be used in text expressions")}dt(L,H,C){let V;C===void 0?C=H:H!==void 0&&(V=H);let M=[],r=[],e=0;for(let t of L)M[e]=V?V(t,e):e,r[e]=C(t,e),e++;return{values:r,keys:M}}render(L,H,C){return this.dt(L,H,C).values}update(L,[H,C,V]){let M=w5(L),{values:r,keys:e}=this.dt(H,C,V);if(!Array.isArray(M))return this.ut=e,r;let t=this.ut??=[],i=[],A,p,o=0,x=M.length-1,d=0,s=r.length-1;for(;o<=x&&d<=s;)if(M[o]===null)o++;else if(M[x]===null)x--;else if(t[o]===e[d])i[d]=H1(M[o],r[d]),o++,d++;else if(t[x]===e[s])i[s]=H1(M[x],r[s]),x--,s--;else if(t[o]===e[s])i[s]=H1(M[o],r[s]),v1(L,i[s+1],M[o]),o++,s--;else if(t[x]===e[d])i[d]=H1(M[x],r[d]),v1(L,M[o],M[x]),x--,d++;else if(A===void 0&&(A=y5(e,d,s),p=y5(t,o,x)),A.has(t[o]))if(A.has(t[x])){let S=p.get(e[d]),k=S!==void 0?M[S]:null;if(k===null){let w=v1(L,M[o]);H1(w,r[d]),i[d]=w}else i[d]=H1(k,r[d]),v1(L,M[o],k),M[S]=null;d++}else a2(M[x]),x--;else a2(M[o]),o++;for(;d<=s;){let S=v1(L,i[s+1]);H1(S,r[d]),i[d++]=S}for(;o<=x;){let S=M[o++];S!==null&&a2(S)}return this.ut=e,o2(L,i),$}});var B5={numeric_state:(L,H,C)=>`${C} ${B1(L,H.above,H.below)}`,state:(L,H,C)=>{let V=z(H.entity_id)[0],M=z(H.to??H.state);return!M.length||M.some(b)?C:`${C}: ${M.map(r=>a1(L,V,r)).join(", ")}`}},F3=["at","event_type","event","topic","id"];function A2(L,H,C){let V=_2(L,C.entity_id);if(Object.hasOwn(B5,H))return B5[H](L,C,V);let M=F3.map(e=>C[e]).find(e=>e!=null),r=z(M).filter(e=>!b(e));return[H.replaceAll("_"," "),V,r.join(", ")].filter(Boolean).join(" \xB7 ")}var _2=(L,H)=>z(H).map(C=>H2(L,C)).join(", ");var E3=["if","choose","parallel","sequence","triggers"],D3=["alias","enabled"];function _1(L,H){let C=R(L,H.started);return H.outcome==="running"?l(L.language,"busy_since",{time:C}):H.outcome==="stopped"?l(L.language,"timed_out"):l(L.language,"done_at",{time:C})}var T1={type:"action",label:"type_action",icon:e2,color:"var(--primary-color, #03a9f4)",matches:()=>!0,ports:()=>["next","on_error"],editor:"action",refuses:L=>E3.find(H=>H in L),nameOf:L=>["event","scene"].find(H=>H in L),describe(L,H){let C=H.action??H.service;if(typeof C=="string"){let V=b(H.target)?H.target.entity_id:void 0;return[C,_2(L,V)].filter(Boolean).join(" \xB7 ")}return Object.keys(H).find(V=>!D3.includes(V))??""},explain:(L,H,C)=>_1(L,C)};var $3=["and","or","not"],P5=L=>L.condition??$3.find(H=>H in L);function N3(L){let H=Object.entries(L.details).filter(([C,V])=>C!==""&&V.result&&"state"in V.result);return H.length===1?H[0][1]:void 0}var _5={type:"condition",label:"type_condition",icon:p5,color:"var(--purple-color, #926bc7)",matches:L=>P5(L)!==void 0||"condition"in L,ports:()=>["then","else"],portText:{then:"yes",else:"no"},twoSided:!0,editor:"condition",describe:(L,H)=>A2(L,String(P5(H)),H),explain(L,H,C){let V=(o,x={})=>l(L.language,o,x),M=C.outcome==="yes";if(C.error)return V("no_error",{error:C.error});let r=N3(C)?.result;if(!r)return V(M?"yes_plain":"no_plain");let e=z(H.config.entity_id)[0],t=H.config.attribute===void 0?e:void 0,i=a1(L,t,r.state),A=M?B1(L,H.config.above,H.config.below):B1(L,r.wanted_state_above,r.wanted_state_below);if(A)return M?V("yes_limits",{value:i,limits:A}):V("no_value",{value:i,wanted:A});if(M)return V("yes_value",{value:i});let p=z(H.config.state??r.wanted_state);return!p.length||p.some(b)?V("no_plain"):V("no_value",{value:i,wanted:p.map(o=>a1(L,t,o)).join(", ")})}};var d2=L=>b(L.repeat)?L.repeat:{},T5={type:"repeat",label:"type_repeat",icon:u5,color:"var(--purple-color, #926bc7)",matches:L=>"repeat"in L,ports:()=>["then","else"],portText:{then:"again",else:"finished"},twoSided:!0,add:{label:"add_repeat",config:{repeat:{count:2}}},refuses:L=>"while"in d2(L)||"until"in d2(L)?"repeat":void 0,clean(L){if(!b(L.repeat))return L;let{sequence:H,...C}=L.repeat;return{...L,repeat:C}},editor(L){let H=d2(L);return!("for_each"in H)&&typeof H.count!="string"?[{label:"repeat_times",selector:{number:{min:0,mode:"box"}},value:H.count,change:V=>({...L,repeat:V===void 0?null:{count:V}})}]:[{label:"type_repeat",selector:{object:{}},value:H,change:V=>({...L,repeat:V})}]},describe(L,H){let C=d2(H);if("count"in C)return l(L.language,"repeat_count",{count:String(C.count)});if("for_each"in C){let V=z(C.for_each).map(M=>b(M)?"\u2026":String(M)).join(", ");return l(L.language,"repeat_each",{items:V})}return l(L.language,"repeat_endless")},explain(L,H,C){let V=C.details.repeat?.result??{},{index:M,count:r,item:e,finished:t}=V;if(t)return l(L.language,"rounds_done",{count:r??0});if(M===void 0)return"";let A=r!=null?e===void 0?"round_of":"round_item":"round",p=b(e)||Array.isArray(e)?"\u2026":e??"";return l(L.language,A,{index:M,count:r??"",item:p})}};var R5={type:"stop",label:"type_stop",icon:S5,color:"var(--quiet)",matches:L=>"stop"in L,ports:()=>[],editor:"action",describe:(L,H)=>H.stop?String(H.stop):"",explain:L=>l(L.language,"stopped")};var F5={type:"trigger",label:"type_trigger",icon:d5,color:"var(--amber-color, #c77700)",starts:!0,matches:L=>"trigger"in L||"platform"in L,ports:()=>["next"],editor:"trigger",describe:(L,H)=>A2(L,String(H.trigger??H.platform),H),explain(L,H,C){let V=R(L,C.started),M=C.details.trigger;if(!M||M.platform===null)return l(L.language,"manual",{time:V});let r=M.entity_id,e=M.to_state;return typeof r=="string"&&e!==void 0&&e!==null?l(L.language,"became",{name:H2(L,r),state:a1(L,r,e),time:V}):l(L.language,"fired",{time:V})}};var E5={type:"variables",label:"type_variables",icon:g5,color:"var(--quiet)",matches:L=>"variables"in L&&!("action"in L),ports:()=>["next","on_error"],editor:"action",describe:(L,H)=>Object.keys(H.variables??{}).join(", "),explain:(L,H,C)=>_1(L,C)};var D5={type:"wait_for_all",label:"type_wait_for_all",icon:t5,color:"var(--quiet)",matches:L=>"wait_for_all"in L,ports:()=>["next"],editor:()=>[],add:{label:"merge",config:{wait_for_all:null}},describe:L=>l(L.language,"merge"),explain:(L,H,C)=>l(L.language,C.outcome==="running"?"paths_waiting":"paths_in")};var $5=["delay","wait_for_trigger","wait_template"],N5={type:"wait",label:"type_action",icon:h5,color:T1.color,matches:L=>$5.some(H=>H in L),ports:L=>"timeout"in L&&!("delay"in L)?["next","else","on_error"]:["next","on_error"],portText:{else:"late"},editor:"action",nameOf:L=>$5.find(H=>H in L),describe(L,H){if(!("delay"in H))return l(L.language,"wait_event");let C=e5(H.delay),V=C===void 0?"\u2026":b1(L,C);return l(L.language,"wait",{duration:V})},explain(L,H,C){return C.outcome==="no"?l(L.language,"too_late"):C.outcome==="running"?l(L.language,"waiting_since",{time:R(L,C.started)}):C.outcome==="stopped"?_1(L,C):l(L.language,"waited",{duration:b1(L,V2(C))})}};var n2=[F5,_5,R5,T5,D5,E5,N5,T1],W3=new Map(n2.map(L=>[L.type,L])),x1=L=>n2.find(H=>H.matches(L)),g=L=>W3.get(L.type)??T1,d1=L=>g(L).ports(L.config);function R1(L,H){let C={next:"port_next",then:"yes",else:"no",on_error:"error"};return g(L).portText?.[H]??C[H]}function T2(L,H){let C=V2(H);return C<.1?"":b1(L,C)}function N(L,H){let C=H.config.alias;if(typeof C=="string"&&C)return C;let V=L.replaceAll("_"," ").trim()||L;return V.charAt(0).toUpperCase()+V.slice(1)}var F1=(L,H)=>g(H).describe(L,H.config);function R2(L,H,C){return C.outcome==="error"?l(L.language,"failed",{error:C.error??""}):C.outcome==="skipped"?l(L.language,"skipped"):C.outcome==="cancelled"?l(L.language,"interrupted"):g(H).explain?.(L,H,C)??""}function p2(L,H,C,V){let M=F2(V,H);return M?R2(L,C,M):l(L.language,V.visits[H]?"times":"not_reached",{count:V.visits[H]??0})}function F2(L,H){return L.steps.findLast(C=>C.node===H)}var I3=["next","then","else","on_error"];function W5(L){let H=[];for(let[C,V]of Object.entries(L))for(let M of I3)for(let r of V.links[M]??[])L[r]&&H.push({from:C,port:M,to:r,back:!1,via:[]});return H}function m2(L,H){let C=new Map;for(let t of H)C.set(t.from,[...C.get(t.from)??[],t]);let V=new Map,M=[],r=Object.keys(L),e=[...r.filter(t=>g(L[t]).starts),...r.filter(t=>!H.some(i=>i.to===t)),...r];for(let t of e){if(V.has(t))continue;V.set(t,"open"),M.push(t);let i=[{id:t,index:0}];for(;i.length;){let A=i[i.length-1],p=C.get(A.id)?.[A.index++];p?V.get(p.to)==="open"?p.back=!0:V.has(p.to)||(V.set(p.to,"open"),M.push(p.to),i.push({id:p.to,index:0})):(V.set(A.id,"closed"),i.pop())}}return M}function I5(L,H){let C=new Map(L.map(M=>[M,0])),V=H.filter(M=>!M.back);for(let M=!0;M;){M=!1;for(let{from:r,to:e}of V){let t=C.get(r)+1;C.get(e)<t&&(C.set(e,t),M=!0)}}return C}var s1={next:0,then:-.25,else:.25,on_error:.5},E1=14;var U3=32,z3=12,G3=8,z5=L=>L.reduce((H,C)=>H+C,0)/L.length;function U5(L,H){let C=-1/0,V=L.map((r,e)=>{let t=Math.max(H[e],C+r.size/2);return C=t+r.size/2+U3,t}),M=z5(V.map((r,e)=>H[e]-r));L.forEach((r,e)=>r.cross=V[e]+M)}function G5(L,H,C){let V=m2(L,H),M=I5(V,H),r=new Map,e=[],t=(o,x,d)=>{let s={id:o,layer:x,cross:0,size:d};r.set(o,s),(e[x]??=[]).push(s)};for(let o of V)t(o,M.get(o),C);let i=[];H.forEach((o,x)=>{if(o.back)return;let d=o.from,s=Math.sign(s1[o.port])*(o.port==="on_error"?2:1);for(let S=M.get(o.from)+1;S<M.get(o.to);S++){let k=`#${x}.${S}`;t(k,S,z3),o.via.push(k),i.push([d,k,s]),d=k}i.push([d,o.to,s])});let A=new Map,p=new Map;for(let[o,x,d]of i)p.set(o,[...p.get(o)??[],[x,d]]),A.set(x,[...A.get(x)??[],[o,d]]);for(let o of e)U5(o,o.map((x,d)=>d));for(let o=0;o<G3;o++){let x=o%2===0,d=x?A:p;for(let s of x?e:[...e].reverse()){let S=w=>{let K=d.get(w.id);return K?z5(K.map(([N1,c])=>r.get(N1).cross+(x?1:-1)*c*(C/2))):w.cross},k=new Map(s.map(w=>[w,S(w)]));s.sort((w,K)=>k.get(w)-k.get(K)),U5(s,s.map(w=>k.get(w)))}}return r}var E2=18;function Q3(L,[H,C],V){if(L.port!=="on_error")return{corners:[],start:[H+V.main/2,C+s1[L.port]*V.cross]};let M=C+V.cross/2;return{corners:[[H,M],[H,M+E1]],start:[H+V.main/2+8,M+E1]}}function Q5(L,H,C){let V=H.get(L.from),M=H.get(L.to),{corners:r,start:e}=Q3(L,V,C),t=[M[0]-C.main/2,M[1]];return{from:V,to:M,corners:r,start:e,end:t,back:L.back||t[0]<e[0]+10}}function K5({corners:L,start:H,end:C},V,M){return q5([...L,H,[H[0]+24,H[1]],[H[0]+24,V],[C[0]-24,V],[C[0]-24,C[1]],C],M)}function j5({corners:L,start:H,end:C},V,M,r){let e=[H];for(let[i,A]of V)e.push([i-M/2,A],[i+M/2,A]);e.push(C);let t=L.length?q5([...L,H],r):`M ${r(H)}`;for(let i=1;i<e.length;i++){let A=e[i-1],p=e[i];if(A[1]===p[1])t+=` L ${r(p)}`;else{let o=(A[0]+p[0])/2;t+=` C ${r([o,A[1]])} ${r([o,p[1]])} ${r(p)}`}}return t}function q5(L,H){let C=`M ${H(L[0])}`;for(let V=1;V<L.length-1;V++){let[M,r,e]=[L[V-1],L[V],L[V+1]],t=i=>{let A=Math.hypot(i[0]-r[0],i[1]-r[1])||1,p=Math.min(10,A/2)/A;return[r[0]+(i[0]-r[0])*p,r[1]+(i[1]-r[1])*p]};C+=` L ${H(t(M))} Q ${H(r)} ${H(t(e))}`}return`${C} L ${H(L[L.length-1])}`}var K3=90,X5=40;function j3(L,H){let C=new Map;for(let V of Object.keys(L)){let M=H?.[V];if(!Array.isArray(M)||!M.slice(0,2).every(Number.isFinite)||M.length<2)return;C.set(V,{x:M[0],y:M[1]})}return C}function q3(L,H,C,V){let M=new Map;if(V){m2(L,H);for(let[r,{x:e,y:t}]of V)M.set(r,[e+C.main/2,t+C.cross/2])}else for(let{id:r,layer:e,cross:t}of G5(L,H,C.cross).values())M.set(r,[e*(C.main+K3)+C.main/2,t]);return M}function X3(L,H,C,V){let M=Math.min(...H.map(t=>L.get(t)[0]))-C.main/2,r=Math.min(...H.map(t=>L.get(t)[1]-C.cross/2),...[...L.values()].map(t=>t[1])),e=[V-M,-r];for(let[t,[i,A]]of L)L.set(t,[i+e[0],A+e[1]]);return e}function D2(L,H,C=!1,V=null){let M=Object.keys(L);if(!M.length)return{width:0,height:0,nodes:new Map,links:[],exits:[],origin:{x:0,y:0}};let r=([c,T])=>C?{x:T,y:c}:{x:c,y:T},e=c=>{let{x:T,y}=r(c);return`${Y5(T)} ${Y5(y)}`},t=C?{main:H.height,cross:H.width}:{main:H.width,cross:H.height},i=W5(L),A=C?void 0:j3(L,V),p=q3(L,i,t,A),o=i.some(c=>c.back)?X5:0,x=X3(p,M,t,o),d=[...p.values()],s=Math.max(...d.map(c=>c[0]))+t.main/2+o,S=Math.max(...M.map(c=>p.get(c)[1]+t.cross/2),...d.map(c=>c[1])),k=i.map(c=>{let T={from:c.from,port:c.port,to:c.to},y=Q5(c,p,t);if(!y.back){let p1=c.via.map(Z2=>p.get(Z2));return{...T,path:j5(y,p1,t.main,e)}}let W1=A&&Math.abs(y.to[1]-y.from[1])>t.cross+2*E2;W1||(S+=E2),s=Math.max(s,y.start[0]+X5);let I1=W1?(y.from[1]+y.to[1])/2:S;return{...T,path:K5(y,I1,e)}}),w=M.flatMap(c=>d1(L[c]).map(T=>{let[y,W1]=p.get(c),I1=T==="on_error",p1=[I1?y:y+t.main/2,W1+s1[T]*t.cross],Z2=I1?[y+34,p1[1]+E1]:[p1[0]+20,p1[1]];return{from:c,port:T,at:r(p1),label:r(Z2)}})),K=new Map;for(let c of M){let{x:T,y}=r(p.get(c));K.set(c,{x:T-H.width/2,y:y-H.height/2})}let N1=r([s,S]);return{width:N1.x,height:N1.y,nodes:K,links:k,exits:w,origin:r(x)}}var Y5=L=>Math.round(L*10)/10;var Z=(L,H)=>a`
  <svg class="icon" viewBox="0 0 24 24" role=${H?"img":"presentation"} aria-label=${H??""}>
    ${J`<path d=${L}></path>`}
  </svg>
`,Z1={not_started:r2,queued:o5,running:s5,done:b2,yes:b2,no:a5,skipped:r2,stopped:c5,cancelled:r2,error:L2};var P=O`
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
`,V1=O`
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
`,u1=O`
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
`;var J5=J`
  <defs>
    ${["","-taken","-failed"].map(L=>J`
        <marker id="arrow${L}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${L}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`)}
  </defs>`;function C3({port:L,taken:H,path:C},V){let M=L==="on_error";return J`
    <path class=${["link",H&&"taken",M&&"failed",V&&"chosen"].filter(Boolean).join(" ")} d=${C}
      marker-end="url(#arrow${M?"-failed":H?"-taken":""})"></path>`}var H3=({from:L,port:H,to:C,path:V},M)=>J`
  <path class="grip" d=${V}
    @click=${r=>M(r,{from:L,port:H,to:C})}></path>`,V3=(L,H)=>L&&H?J`<path class="link chosen" d="M ${L.x} ${L.y} L ${H.x} ${H.y}"></path>`:m;function L3(L){let H=document.createElementNS("http://www.w3.org/2000/svg","path");return H.setAttribute("d",L),H.getPointAtLength(H.getTotalLength()/2)}function M3(L,{id:H,node:C,place:V,run:M,selected:r,refused:e,click:t,focus:i}){let A=g(C),p=M?.visits[H]??0,o=M?F2(M,H)?.outcome:void 0,x=M?p2(L,H,C,M):F1(L,C);return a`
    <button
      class=${P1({node:!0,card:!0,[`is-${o}`]:!!o,unreached:!!M&&!p,disabled:!C.enabled,selected:r,refused:e})}
      data-id=${H}
      style="left:${V.x}px;top:${V.y}px;--tint:${A.color}"
      aria-pressed=${r?"true":"false"}
      title=${x}
      @click=${t}
      @focus=${i}
    >
      <span class="kind">${Z(A.icon,l(L.language,A.label))}</span>
      <span class="words">
        <span class="title">${N(H,C)}</span>
        <span class="line">
          ${!M&&!C.enabled?l(L.language,"disabled"):x}
        </span>
      </span>
      ${o?a`
            <span class="badge outcome-${o}">
              ${Z(Z1[o])}
              ${p>1?a`<span class="count">${p}×</span>`:m}
            </span>
          `:m}
    </button>
  `}var G={width:230,height:84},n1=24,r3=.2,Y3=2,e3=(L,H,C)=>Math.min(C,Math.max(H,L));function t3(L,H,C,V,M){let{width:r,height:e}=L,t=Math.min((r-2*n1)/H.width,(e-2*n1)/H.height),i=e3(t,M?r3:.85,1),A=(p,o,x,d,s)=>o*i<=p-2*n1?(p-o*i)/2:x?n1:p/2-(d+s)*i;return{x:A(r,H.width,!V,C.x,G.width/2),y:A(e,H.height,V,C.y,G.height/2),zoom:i}}function i3({x:L,y:H,zoom:C},V,{x:M,y:r}){let e=e3(C*V,r3,Y3),t=e/C;return{x:M-(M-L)*t,y:r-(r-H)*t,zoom:e}}function o3({x:L,y:H,zoom:C},V,M){let r=(e,t,i)=>e<n1?n1-e:Math.min(0,i-n1-e-t*C);return{x:r(L+V.x*C,G.width,M.width),y:r(H+V.y*C,G.height,M.height)}}var a3=O`  :host {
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
    width: ${G.width}px;
    height: ${G.height}px;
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
`;var J3=5,A3=10,B=class extends u{constructor(){super(...arguments);this.narrow=!1;this.editing=!1;this._pulling=!1;this._view={x:0,y:0,zoom:1};this._drawing=D2({},G);this._pointers=new Map;this._dragging=!1;this._untouched=!0;this._resize=new ResizeObserver(()=>this._untouched&&this._fit());this._wheel=C=>{C.preventDefault();let V=this._stage.getBoundingClientRect();C.ctrlKey||C.metaKey?this._zoomAt(Math.exp(-C.deltaY/200),C.clientX-V.x,C.clientY-V.y):this._move(-C.deltaX,-C.deltaY)};this._choose=(C,V)=>{this._dragging||this._from||(C.stopPropagation(),this._link=V,this.updateComplete.then(()=>this.renderRoot.querySelector(".remove")?.focus({preventScroll:!0})))}}willUpdate(C){if(C.has("editing")&&!this.editing&&(this._from=this._link=this._moving=void 0),!C.has("flow")&&!C.has("narrow"))return;let V=C.get("flow"),M=V?.flow_id===this.flow.flow_id&&!C.has("narrow");if(M&&V.nodes===this.flow.nodes&&V.layout===this.flow.layout)return;let{origin:r}=this._drawing;if(this._drawing=D2(this.flow.nodes,G,this.narrow,this.flow.layout),this._untouched=!M||!(this.narrow?this.editing:this.flow.layout),this._untouched||this.narrow||C.has("editing")||!V?.layout)return;let{x:e,y:t,zoom:i}=this._view,A=this._drawing.origin;this._view={x:e+(r.x-A.x)*i,y:t+(r.y-A.y)*i,zoom:i}}get places(){return Object.fromEntries([...this._drawing.nodes].map(([C,{x:V,y:M}])=>[C,[Math.round(V),Math.round(M)]]))}firstUpdated(){this._resize.observe(this._stage),this._stage.addEventListener("wheel",this._wheel,{passive:!1})}updated(C){(C.has("flow")||C.has("narrow"))&&this._untouched&&this._fit()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._resize.observe(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}_text(C,V={}){return l(this.hass.language,C,V)}_fit(C=!1){let V=this._stage.getBoundingClientRect(),M=this._drawing;if(!V.width||!V.height||!M.width)return;let r=Object.keys(this.flow.nodes).find(t=>this._starts(t)),e=r&&M.nodes.get(r)||{x:0,y:0};this._view=t3(V,M,e,this.narrow,C)}_starts(C){let V=this.flow.nodes[C];return!!(V&&g(V).starts)}_zoomAt(C,V,M){this._untouched=!1,this._view=i3(this._view,C,{x:V,y:M})}_zoomMiddle(C){let{width:V,height:M}=this._stage.getBoundingClientRect();this._zoomAt(C,V/2,M/2)}_move(C,V){this._untouched=!1,this._view={...this._view,x:this._view.x+C,y:this._view.y+V}}_down(C){if(C.pointerType==="mouse"&&C.button!==0)return;let V={x:C.clientX,y:C.clientY};if(this._pointers.set(C.pointerId,V),this._pointers.size===1){this._pressed=V,this._dragging=!1;let M=this._idAt(C.target),r=M&&this._drawing.nodes.get(M);if(this.editing&&!this.narrow&&!this._from&&M&&r){let{origin:e}=this._drawing;this._moving={id:M,place:{x:r.x-e.x,y:r.y-e.y},pointer:V}}}else this._moving=this._from=this._pointer=void 0,this._pulling=!1}_idAt(C){return(C instanceof Element?C.closest(".node"):null)?.dataset.id}_inside({x:C,y:V}){let M=this._stage.getBoundingClientRect(),r=this._view;return{x:(C-M.x-r.x)/r.zoom,y:(V-M.y-r.y)/r.zoom}}_pull(C,V){C.pointerType==="mouse"&&C.button!==0||(this._from=V,this._pulling=!0,this._pointer=void 0,this._link=void 0)}_connect(C){let V=this._from;this._from=this._pointer=void 0,!(!V||!C||C===V.from||this._starts(C))&&this._tell("connected",{from:V.from,port:V.port,to:C})}_tell(C,V){this.dispatchEvent(new CustomEvent(C,{detail:V}))}_remove(){let C=this._link;this._link=void 0,C&&this._tell("disconnected",C)}_key(C){C.key==="Escape"&&(this._from=this._link=void 0),!(!this.editing||C.key!=="Delete"&&C.key!=="Backspace")&&(this._link?this._remove():this.selected&&this._tell("node-removed",this.selected))}_drag(C){let V=this._pointers.get(C.pointerId);if(!V)return;let M={x:C.clientX,y:C.clientY};if(!this._dragging&&this._pressed){if(Math.hypot(M.x-this._pressed.x,M.y-this._pressed.y)<J3)return;this._dragging=!0,this._stage.setPointerCapture(C.pointerId)}let r=[...this._pointers].filter(([A])=>A!==C.pointerId);this._pointers.set(C.pointerId,M);let e=r[0]?.[1];if(!e&&this._pulling){this._pointer=this._inside(M);return}if(!e&&this._moving){let{id:A,place:p,pointer:o}=this._moving,{origin:x}=this._drawing,d=(w,K)=>Math.round((w+K/this._view.zoom)/A3)*A3,s=d(p.x,M.x-o.x),S=d(p.y,M.y-o.y),k=this._drawing.nodes.get(A);(k.x-x.x!==s||k.y-x.y!==S)&&this._tell("node-moved",{id:A,x:s,y:S});return}if(!e){this._move(M.x-V.x,M.y-V.y);return}let t=this._stage.getBoundingClientRect(),i=A=>Math.hypot(A.x-e.x,A.y-e.y)||1;this._move((M.x-V.x)/2,(M.y-V.y)/2),this._zoomAt(i(M)/i(V),(M.x+e.x)/2-t.x,(M.y+e.y)/2-t.y)}_up(C){this._pointers.delete(C.pointerId),this._moving=void 0;let V=this._pulling&&this._pointer;if(this._pulling=!1,!V)return;let M=this.renderRoot;this._connect(C.type==="pointerup"?this._idAt(M.elementFromPoint(C.clientX,C.clientY)):void 0)}_click(C,V){if(C.stopPropagation(),this._dragging){this._dragging=!1;return}if(this._link=void 0,this._from){this._connect(V);return}this._tell("node-selected",V)}show(C){let V=this._drawing.nodes.get(C);if(!V||this._pointers.size)return;this._stage.scrollTo(0,0);let{x:M,y:r}=o3(this._view,V,this._stage.getBoundingClientRect());(M||r)&&this._move(M,r)}render(){let{x:C,y:V,zoom:M}=this._view,r=this._drawing,e=new Set(this.run?.links.map(d=>d.join(" "))),t=r.links.map(d=>({...d,taken:e.has(`${d.from} ${d.port} ${d.to}`)}));t.sort((d,s)=>Number(d.taken)-Number(s.taken));let i=new Set(r.links.map(d=>`${d.from} ${d.port}`)),A=r.exits.filter(({from:d,port:s})=>s!=="next"&&(i.has(`${d} ${s}`)||this.editing&&s!=="on_error")),p=d=>d.from===this._link?.from&&d.port===this._link.port&&d.to===this._link.to,o=t.find(p),x=o&&L3(o.path);return a`
      <div
        class=${P1({stage:!0,traced:!!this.run,connecting:!!this._from})}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${d=>this._click(d)}
        @keydown=${this._key}
      >
        <div class="world" style="transform: translate(${C}px, ${V}px) scale(${M})">
          <svg class="links" width=${r.width} height=${r.height} aria-hidden="true">
            ${J5} ${t.map(d=>C3(d,d===o))}
            ${this.editing?t.map(d=>H3(d,this._choose)):m}
            ${V3(this._from?.at,this._pointer)}
          </svg>
          ${A.map(({label:d,port:s,from:S})=>a`
              <span class="label" style="left:${d.x}px;top:${d.y}px">
                ${this._text(R1(this.flow.nodes[S],s))}
              </span>
            `)}
          ${b5(r.nodes,([d])=>d,([d,s])=>this._node(d,s))}
          ${this.editing?r.exits.map(d=>this._dot(d)):m}
          ${o&&x?a`
                <button class="remove round card" style="left:${x.x}px;top:${x.y}px"
                  title=${this._text("disconnect",{name:this._name(o.to)})}
                  aria-label=${this._text("disconnect",{name:this._name(o.to)})}
                  @click=${d=>{d.stopPropagation(),this._remove()}}>
                  ${Z(A1)}
                </button>
              `:m}
        </div>
      </div>
      ${this.editing&&!r.nodes.size?a`<div class="hint words card" role="status">${this._text("new_flow_help")}</div>`:m}
      ${this._from?a`
            <div class="hint card" role="status">
              ${this._text("connect_to",{name:this._name(this._from.from)})}
              <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
                @click=${()=>this._from=void 0}>
                ${Z(A1)}
              </button>
            </div>
          `:m}
      <div class="zoom card">
        ${[["zoom_in",t2,()=>this._zoomMiddle(1.25)],["zoom_out",v5,()=>this._zoomMiddle(.8)],["zoom_fit",A5,()=>this._fit(!0)]].map(([d,s,S])=>a`
            <button class="round" title=${this._text(d)} aria-label=${this._text(d)} @click=${S}>
              ${Z(s)}
            </button>
          `)}
      </div>
    `}_name(C){return N(C,this.flow.nodes[C])}_dot(C){let{from:V,port:M,at:r}=C,e=this._text("connect",{name:this._name(V),port:this._text(R1(this.flow.nodes[V],M))});return a`
      <button
        class=${P1({dot:!0,failed:M==="on_error",active:this._from?.from===V&&this._from.port===M})}
        style="left:${r.x}px;top:${r.y}px"
        title=${e}
        aria-label=${e}
        @pointerdown=${t=>this._pull(t,C)}
        @click=${t=>{t.stopPropagation(),this._dragging=!1,this._from=C}}
      ></button>
    `}_node(C,V){let M=this.flow.nodes[C];return M?M3(this.hass,{id:C,node:M,place:V,run:this.run,selected:this.selected===C,refused:!!this._from&&(this._starts(C)||this._from?.from===C),click:r=>this._click(r,C),focus:()=>this.show(C)}):m}};B.styles=[P,a3],n([v({attribute:!1})],B.prototype,"hass",2),n([v({attribute:!1})],B.prototype,"flow",2),n([v({attribute:!1})],B.prototype,"run",2),n([v()],B.prototype,"selected",2),n([v({type:Boolean,reflect:!0})],B.prototype,"narrow",2),n([v({type:Boolean,reflect:!0})],B.prototype,"editing",2),n([h()],B.prototype,"_from",2),n([h()],B.prototype,"_pointer",2),n([h()],B.prototype,"_link",2),n([h()],B.prototype,"_view",2),n([C2(".stage")],B.prototype,"_stage",2),B=n([f("flow-canvas")],B);function F(L,H=!1){history[H?"replaceState":"pushState"](null,"",L),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:H}}))}var _=class extends u{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._search="";this._busy=!1}_text(C,V={}){return l(this.hass.language,C,V)}shouldUpdate(C){return C.size>1||!C.has("hass")||!this.hasUpdated}async firstUpdated(){try{this._automations=await this.hass.callWS({type:"flow/automations"})}catch(C){this._error=X(C)}}async _choose(C){this._chosen=C,this._preview=void 0,this._error=void 0;try{let V=await this.hass.callWS({type:"flow/convert",entity_id:C.entity_id});if(this._chosen!==C)return;let M={flow_id:C.entity_id,entity_id:"",alias:C.name,description:null,mode:"",nodes:V.nodes,layout:null,last_run:null};this._preview={flow:M,yaml:V.yaml}}catch(V){this._chosen===C&&(this._error=X(V))}}async _add(){this._busy=!0,this._error=void 0;try{let{flow_id:C}=await this.hass.callWS({type:"flow/import",entity_id:this._chosen.entity_id});F(`${this.base}/${encodeURIComponent(C)}`)}catch(C){this._error=X(C)}finally{this._busy=!1}}_back(){this._chosen?(this._chosen=void 0,this._preview=void 0,this._error=void 0):F(this.base)}render(){return a`
      <header>
        <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
          @click=${this._back}>
          ${Z(M2)}
        </button>
        <h1>${this._chosen?.name??this._text("convert")}</h1>
      </header>
      ${this._chosen?this._renderChosen():this._renderList()}
    `}_renderList(){let C=this._automations,V=this._search.trim().toLowerCase(),M=C?.filter(r=>r.name.toLowerCase().includes(V));return a`
      <main class="list">
        ${this._error?a`<p class="error" role="alert">${this._text("convert_failed",{error:this._error})}</p>`:m}
        ${C?C.length?a`
                <p>${this._text("convert_help")}</p>
                <input type="search" .value=${this._search}
                  placeholder=${this._text("convert_search")}
                  aria-label=${this._text("convert_search")}
                  @input=${r=>{this._search=r.target.value}} />
                ${M.length?a`<div class="card">${M.map(r=>this._row(r))}</div>`:a`<p>${this._text("convert_nothing")}</p>`}
              `:a`<p>${this._text("convert_none")}</p>`:a`<p>${this._error?m:this._text("loading")}</p>`}
      </main>
    `}_row(C){return a`
      <button class="row" ?disabled=${!!C.problem} @click=${()=>this._choose(C)}>
        <span>${C.name}</span>
        ${C.problem?a`<small>${this._text("convert_cannot",{error:C.problem})}</small>`:m}
      </button>
    `}_renderChosen(){let C=this._preview;return a`
      ${C?a`
            <flow-canvas .hass=${this.hass} .flow=${C.flow} .narrow=${this.narrow}></flow-canvas>
          `:a`<div class="space">${this._error?m:this._text("loading")}</div>`}
      <footer>
        ${this._error?a`<p class="error" role="alert">${this._text("convert_failed",{error:this._error})}</p>`:m}
        <p>${this._text("convert_warning")}</p>
        <button class="main" ?disabled=${!C||this._busy} @click=${this._add}>
          ${this._text("convert_add")}
        </button>
        ${C?a`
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
    `],n([v({attribute:!1})],_.prototype,"hass",2),n([v()],_.prototype,"base",2),n([v({type:Boolean,reflect:!0})],_.prototype,"narrow",2),n([h()],_.prototype,"_automations",2),n([h()],_.prototype,"_search",2),n([h()],_.prototype,"_chosen",2),n([h()],_.prototype,"_preview",2),n([h()],_.prototype,"_error",2),n([h()],_.prototype,"_busy",2),_=n([f("flow-import")],_);var D1={new:"-/new",import:"-/import"},E=class extends u{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this.searching=!1;this.gone=!1}_text(C,V={}){return l(this.hass.language,C,V)}render(){return a`
      <header>
        <button class="round menu" aria-label="Menu"
          @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>
          ${Z(l5)}
        </button>
        <h1>${this._text("flows")}</h1>
        <button class="round" title=${this._text("new_flow")} aria-label=${this._text("new_flow")}
          @click=${()=>F(`${this.base}/${D1.new}`)}>
          ${Z(t2)}
        </button>
        <button class="round" title=${this._text("convert")} aria-label=${this._text("convert")}
          @click=${()=>F(`${this.base}/${D1.import}`)}>
          ${Z(m5)}
        </button>
        <button class="round" title=${this._text("reload")} aria-label=${this._text("reload")}
          @click=${()=>{this.hass.callService("flow","reload")}}>
          ${Z(Z5)}
        </button>
      </header>
      <main>${this._list()}</main>
    `}_list(){if(this.error)return a`<p class="message">${this._text("load_failed",{error:this.error})}</p>`;if(!this.data||this.searching)return a`<p class="message">${this._text("loading")}</p>`;let{flows:C,problems:V}=this.data;return a`
      ${this.gone?a`<p class="message">${this._text("gone")}</p>`:m}
      ${V.map(M=>a`
          <div class="card problem" role="alert">
            <span class="outcome-error">${Z(L2)}</span>
            <div>
              <strong>${this._text("problem",{name:M.name})}</strong>
              <div>${M.error}</div>
            </div>
          </div>
        `)}
      ${C.length?a`<div class="card list">${C.map(M=>this._row(M))}</div>`:a`
            <div class="empty">
              ${Z(P2)}
              <h2>${this._text("no_flows")}</h2>
              <p>${this._text("no_flows_help")}</p>
            </div>
          `}
    `}_row(C){let V=`${this.base}/${encodeURIComponent(C.flow_id)}`,M=this.hass.states[C.entity_id]?.state,r=C.last_run;return a`
      <div class="row">
        <a href=${V}
          @click=${e=>{e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),F(V))}}>
          <span class="outcome-${r?.outcome??"no"}">
            ${Z(r?Z1[r.outcome]:P2)}
          </span>
          <span class="words">
            <span class="name">${C.alias}</span>
            <span class="sub">
              ${M==="unavailable"?`${this._text("unavailable")} \xB7 `:m}
              ${r?`${this._text(`run_${r.outcome}`)} \xB7 ${R(this.hass,r.started,!0)}`:this._text("never_run")}
            </span>
          </span>
          ${Z(i5)}
        </a>
        <label class="switch">
          <input type="checkbox" role="switch" .checked=${M==="on"}
            ?disabled=${M!=="on"&&M!=="off"}
            aria-label=${this._text("switch",{name:C.alias})}
            @change=${e=>{this.hass.callService("flow",e.target.checked?"turn_on":"turn_off",{},{entity_id:C.entity_id})}} />
          <span class="track"></span>
        </label>
      </div>
    `}};E.styles=[P,O`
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
    `],n([v({attribute:!1})],E.prototype,"hass",2),n([v({attribute:!1})],E.prototype,"data",2),n([v()],E.prototype,"error",2),n([v()],E.prototype,"base",2),n([v({type:Boolean,reflect:!0})],E.prototype,"narrow",2),n([v({type:Boolean})],E.prototype,"searching",2),n([v({type:Boolean})],E.prototype,"gone",2),E=n([f("flow-list")],E);var l2={x:320,y:116};function C0(L,H){let{type:C,nameOf:V}=x1(L),M=L.alias??L[C],t=(typeof M=="string"&&M?M:V?.(L)??C).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40)||C,i=t;for(let A=2;i in H;A++)i=`${t}_${A}`;return i}var d3=(L,H)=>({type:x1(L).type,enabled:L.enabled!==!1,links:H,config:L});function H0(L,H){let C=Object.values(L.layout??{}),V=H&&L.layout?.[H],[M,r]=V?[V[0]+l2.x,V[1]]:[Math.min(0,...C.map(e=>e[0])),Math.max(-l2.y,...C.map(e=>e[1]))+l2.y];for(;C.some(e=>Math.abs(e[0]-M)<240&&Math.abs(e[1]-r)<100);)r+=l2.y;return[M,r]}function n3(L,H,C){let V=C0(H,L.nodes),M=d3(x1(H).clean?.(H)??H,{}),r={...L.nodes,[V]:M},e=C===void 0?void 0:L.nodes[C],t;if(C!==void 0&&e&&!g(M).starts){t=C;let p=d1(e).slice(0,g(e).twoSided?2:1).find(o=>!e.links[o]?.length);p&&(r[C]={...e,links:{...e.links,[p]:[V]}})}let i=L.layout&&{...L.layout,[V]:H0(L,t)};return{flow:{...L,nodes:r,layout:i},id:V}}function p3(L,H,C){let V=d3(C,{});for(let M of d1(V)){let r=L.nodes[H].links[M];r&&(V.links[M]=r)}return{...L,nodes:{...L.nodes,[H]:V}}}function $1(L,H){let C={};for(let[r,e]of Object.entries(L.nodes)){if(r===H)continue;let t=Object.entries(e.links).map(([A,p])=>[A,p.filter(o=>o!==H)]),i=Object.values(e.links).some(A=>A.includes(H));C[r]=i?{...e,links:Object.fromEntries(t)}:e}let{[H]:V,...M}=L.layout??{};return{...L,nodes:C,layout:L.layout&&M}}function v2(L,{from:H,port:C,to:V},M){let r=L.nodes[H],e=(r.links[C]??[]).filter(i=>i!==V),t={...r.links,[C]:M?[...e,V]:e};return{...L,nodes:{...L.nodes,[H]:{...r,links:t}}}}var m3=l1(class extends C1{constructor(){super(...arguments),this.key=m}render(L,H){return this.key=L,H}update(L,[H,C]){return H!==this.key&&(o2(L),this.key=H),C}});var L1=class extends u{constructor(){super(...arguments);this.fields=[]}get _name(){return{label:"name",selector:{text:{}},value:this.config.alias??"",change:C=>{let{alias:V,...M}=this.config;return C?{alias:C,...M}:M}}}render(){return[this._name,...this.fields].map(({label:C,selector:V,value:M,change:r})=>a`
        <ha-selector
          .hass=${this.hass}
          .label=${l(this.hass.language,C)}
          .selector=${V}
          .value=${M}
          .required=${!1}
          @value-changed=${e=>{e.stopPropagation();let t=[r(e.detail.value)];this.dispatchEvent(new CustomEvent("configs",{detail:t}))}}
        ></ha-selector>
      `)}};L1.styles=O`
    :host {
      display: block;
    }
  `,n([v({attribute:!1})],L1.prototype,"hass",2),n([v({attribute:!1})],L1.prototype,"config",2),n([v({attribute:!1})],L1.prototype,"fields",2),L1=n([f("flow-fields")],L1);var l3={mode:"single",max:10,max_exceeded:"warning",max_steps:1e3,initial_state:"last"};function $2(L){let H={...l3,...L},C=L.initial_state;return C!==void 0&&(H.initial_state=C?"on":"off"),H.max_exceeded=String(H.max_exceeded).toLowerCase(),H}function v3(L,H){let C=$2(L),V={...L};for(let M of new Set([...Object.keys(C),...Object.keys(H)])){let r=H[M];if(r===C[M])continue;r==null||r===""||r===l3[M]?delete V[M]:V[M]=M==="initial_state"?r==="on":r}return V}var V0=["silent","debug","info","warning","error","critical"],S1=class extends u{constructor(){super(...arguments);this.properties={}}_text(C){return l(this.hass.language,C)}_choice(C,V){let M=V.map(r=>({value:r,label:this._text(`${C}_${r}`)}));return{name:C,selector:{select:{mode:"dropdown",options:M}}}}render(){let C=$2(this.properties),V=C.mode==="queued"||C.mode==="parallel",M=e=>({number:{min:1,max:e,mode:"box"}}),r=[{name:"alias",required:!0,selector:{text:{}}},{name:"description",selector:{text:{multiline:!0}}},this._choice("mode",["single","restart","queued","parallel"]),...V?[{name:"max",selector:M(100)}]:[],{name:"",type:"expandable",flatten:!0,title:this._text("property_more"),schema:[this._choice("initial_state",["last","on","off"]),this._choice("max_exceeded",V0),{name:"max_steps",selector:M(1e5)},{name:"trigger_variables",selector:{object:{}}}]}];return a`
      <ha-form
        .hass=${this.hass}
        .data=${C}
        .schema=${r}
        .computeLabel=${({name:e})=>e?this._text(`property_${e}`):""}
        @value-changed=${e=>{e.stopPropagation();let t=v3(this.properties,e.detail.value);this.dispatchEvent(new CustomEvent("properties",{detail:t}))}}
      ></ha-form>
    `}};n([v({attribute:!1})],S1.prototype,"hass",2),n([v({attribute:!1})],S1.prototype,"properties",2),S1=n([f("flow-properties")],S1);var x3=["trigger","condition","action"],L0=60,M0=L=>new Promise(H=>setTimeout(H,L)),Q=class extends u{constructor(){super(...arguments);this.kind="action";this.narrow=!1;this._missing=!1;this._value=[]}willUpdate(C){C.has("config")&&(this._value=this.config?[this.config]:[])}firstUpdated(){this.hass.loadFragmentTranslation?.("config"),this._prepare()}async _prepare(){for(let C=0;C<L0&&this.isConnected;C++){let V=this.renderRoot.querySelector("ha-selector")?.shadowRoot?.querySelector(`ha-selector-${this.kind}`)?.shadowRoot?.querySelector(`ha-automation-${this.kind}`);if(!this.config&&V)return;if(V?.shadowRoot?.querySelector(`ha-automation-${this.kind}-row`)){let M=document.createElement("style");M.textContent=".buttons { display: none !important; }",V.shadowRoot.append(M),V.expandAll?.();return}await M0(50)}this._missing=!customElements.get("ha-selector")}render(){return this._missing?this.config?a`<p>${l(this.hass.language,"edit_no_settings")}</p>`:m:a`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{[this.kind]:{}}}
        .value=${this._value}
        @value-changed=${C=>{C.stopPropagation(),this.dispatchEvent(new CustomEvent("configs",{detail:C.detail.value??[]}))}}
      ></ha-selector>
    `}};Q.styles=O`
    :host {
      display: block;
    }
  `,n([v({attribute:!1})],Q.prototype,"hass",2),n([v()],Q.prototype,"kind",2),n([v({attribute:!1})],Q.prototype,"config",2),n([v({type:Boolean})],Q.prototype,"narrow",2),n([h()],Q.prototype,"_missing",2),Q=n([f("flow-settings")],Q);var W=class extends u{constructor(){super(...arguments);this.running=!1;this.narrow=!1}_text(C,V={}){return l(this.hass.language,C,V)}_tell(C,V){this.dispatchEvent(new CustomEvent(C,{detail:V}))}_add(C,V=this.node){for(let M of C){let r=x1(M).refuses?.(M);if(this.session.set({error:r&&this._text("edit_tree",{name:r})}),r)return;let{flow:e,id:t}=n3(this.session.draft,M,V);this.session.change(e),V=t,this._tell("node-added",t)}}_set(C,[V,...M]){let{session:r}=this;if(!V){r.change($1(r.draft,C));return}r.change(p3(r.draft,C,V),`settings ${C}`),M.length&&this._add(M,C)}render(){let{session:C,node:V}=this,{draft:M}=C;if(!M)return m;let r=V&&M.nodes[V]?V:void 0,e=C.outdated(this.flow)?this._text("edit_changed"):C.error;return a`
      ${C.leaving?this._leaving():m}
      ${e?a`<section class="card error" role="alert">${e}</section>`:m}
      ${C.rebuilt&&this.running?a`<section class="card" role="status">${this._text("edit_busy")}</section>`:m}
      ${r?m3(r,this._settings(M,r)):m}
      ${r?this._connections(M,r):this._properties(M)}
      ${this._adding()} ${this._help()}
    `}_leaving(){return a`
      <section class="card" role="alert">
        <p>${this._text("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${()=>this._tell("leave")}>${this._text("edit_discard")}</button>
          <button class="main" @click=${()=>this.session.set({leaving:!1})}>
            ${this._text("edit_continue")}
          </button>
        </div>
      </section>
    `}_settings(C,V){let{config:M}=C.nodes[V],{editor:r}=g(C.nodes[V]),e=t=>this._set(V,t.detail);return typeof r=="function"?a`
        <section class="card">
          <flow-fields .hass=${this.hass} .config=${M} .fields=${r(M)}
            @configs=${e}></flow-fields>
        </section>
      `:a`
      <flow-settings .hass=${this.hass} .kind=${r} .config=${M} .narrow=${this.narrow}
        @configs=${e}></flow-settings>
    `}_connections(C,V){let M=C.nodes[V],r=d1(M).flatMap(e=>(M.links[e]??[]).map(t=>({from:V,port:e,to:t})));return a`
      <section class="card">
        <h2>${N(V,M)}</h2>
        <h3>${this._text("connections")}</h3>
        ${r.length?r.map(e=>this._connection(C,e)):a`<p class="hint">${this._text("connections_none")}</p>`}
        <button class="plain remove" @click=${()=>this.session.change($1(C,V))}>
          ${Z(B2)} ${this._text("remove_node")}
        </button>
      </section>
    `}_connection(C,V){let M=N(V.to,C.nodes[V.to]),r=this._text("disconnect",{name:M});return a`
      <div class="connection">
        <span class="hint">${this._text(R1(C.nodes[V.from],V.port))}</span>
        <span>${M}</span>
        <button class="round" title=${r} aria-label=${r}
          @click=${()=>this.session.change(v2(C,V,!1))}>
          ${Z(A1)}
        </button>
      </div>
    `}_properties(C){return a`
      <section class="card properties">
        <h2>${this._text("properties")}</h2>
        <flow-properties .hass=${this.hass} .properties=${C.properties}
          @properties=${({detail:V})=>{let M=String(V.alias??C.flow_id);this.session.change({...C,alias:M,properties:V},"properties")}}></flow-properties>
        ${this.session.deleting?this._deleting():C.flow_id?this._delete():m}
      </section>
    `}_delete(){return a`
      <button class="plain remove" ?disabled=${this.session.saving}
        @click=${()=>this.session.set({deleting:!0})}>
        ${Z(B2)} ${this._text("delete_flow")}
      </button>
    `}_deleting(){return a`
      <div role="alert">
        <p>${this._text("delete_sure",{name:this.flow.alias})}</p>
        <div class="start">
          <button class="plain" @click=${()=>this.session.set({deleting:!1})}>
            ${this._text("cancel")}
          </button>
          <button class="plain remove" @click=${()=>this._tell("delete")}>
            ${this._text("delete_yes")}
          </button>
        </div>
      </div>
    `}_adding(){return a`
      <section class="card add">
        <h2>${this._text("add_node")}</h2>
        <div class="kinds">${x3.map(C=>a`
            <flow-settings .hass=${this.hass} .kind=${C} .narrow=${this.narrow}
              @configs=${V=>this._add(V.detail)}></flow-settings>
          `)}</div>
        <div class="start">
          ${n2.map(({add:C,icon:V})=>C?a`
                  <button class="plain" @click=${()=>this._add([C.config])}>
                    ${Z(V)} ${this._text(C.label)}
                  </button>
                `:m)}
        </div>
      </section>
    `}_help(){return a`
      <section class="card">
        <p class="hint">${this._text(this.narrow?"edit_help_phone":"edit_help")}</p>
        ${this.narrow?m:a`
              <button class="plain" @click=${()=>this._tell("arrange")}>
                ${Z(n5)} ${this._text("arrange")}
              </button>
            `}
      </section>
    `}};W.styles=[P,V1,u1],n([v({attribute:!1})],W.prototype,"hass",2),n([v({attribute:!1,hasChanged:()=>!0})],W.prototype,"session",2),n([v({attribute:!1})],W.prototype,"flow",2),n([v()],W.prototype,"node",2),n([v({type:Boolean})],W.prototype,"running",2),n([v({type:Boolean,reflect:!0})],W.prototype,"narrow",2),W=n([f("flow-editor")],W);var x2=class{constructor(H){this.saving=!1;this.leaving=!1;this.deleting=!1;this.history=[];this.version="";this.saved=!1;this.changed=H}get canUndo(){return this.history.length>0}get rebuilt(){let[H,C]=[this.draft,this.original];return H?.nodes!==C?.nodes||H?.properties!==C?.properties}get dirty(){return this.rebuilt||this.draft?.layout!==this.original?.layout}outdated(H){return!this.saving&&H.nodes!==this.shown}create(H,C,V){this.shown=H.nodes,this.original=this.draft={...H,alias:C,layout:V,properties:{alias:C}},this.changed()}async open(H,C,V,M){try{let{flow_id:r}=C,e=await H.callWS({type:"flow/config",flow_id:r});if(M().nodes!==C.nodes)return;let t=Object.fromEntries(Object.entries(C.nodes).map(([A,p])=>[A,{...p,config:e.nodes[A]}]));this.version=e.version,this.shown=C.nodes;let{properties:i}=e;this.original=this.draft={...C,nodes:t,layout:V,properties:i}}catch(r){this.error=X(r)}this.changed()}close(H=!1){H&&!this.saved||(this.draft=this.original=this.error=this.shown=this.subject=void 0,this.history=[],this.saving=this.saved=this.leaving=this.deleting=!1,this.changed())}change(H,C){(!C||C!==this.subject)&&(this.history=[...this.history,this.draft]),this.subject=C,this.error=void 0,this.draft=H,this.changed()}place(H){this.draft&&(this.draft={...this.draft,layout:H}),this.changed()}undo(){this.draft=this.history.at(-1)??this.draft,this.history=this.history.slice(0,-1),this.subject=void 0,this.changed()}set(H){Object.assign(this,H),this.changed()}async save(H,C){let V=this.draft;if(V.flow_id&&!this.dirty){this.close();return}if(!Object.values(V.nodes).some(t=>g(t).starts)){this.set({error:l(H.language,"new_flow_help")});return}let{flow_id:M,properties:r}=V,e={nodes:this.changedNodes(),properties:r,...C&&{layout:C}};return this.leaving=!1,this.send(H,"edit_failed",async()=>{if(!M)return(await H.callWS({type:"flow/create",...e})).flow_id;await H.callWS({type:"flow/save",flow_id:M,version:this.version,...e}),this.saved=!0})}async remove(H){let{flow_id:C}=this.draft;return this.deleting=!1,await this.send(H,"delete_failed",async()=>(await H.callWS({type:"flow/delete",flow_id:C,version:this.version}),!0))??!1}changedNodes(){let H=this.original.nodes;return Object.fromEntries(Object.entries(this.draft.nodes).map(([C,{links:V,config:M}])=>[C,M===H[C]?.config?{links:V}:{links:V,settings:M}]))}async send(H,C,V){this.saving=!0,this.error=void 0,this.changed();try{return await V()}catch(M){this.saving=!1,this.error=l(H.language,C,{error:X(M)}),this.changed();return}}};function c1(L,H=""){if(Array.isArray(L))return L.length?L.map(C=>{let V=c1(C,`${H}  `);return`${H}- ${V.trimStart()}`}).join(`
`):"[]";if(b(L)){let C=Object.entries(L);return C.length?C.map(([V,M])=>Array.isArray(M)&&M.length||b(M)&&Object.keys(M).length?`${H}${V}:
${c1(M,`${H}  `)}`:`${H}${V}: ${c1(M)}`.trimEnd()).join(`
`):"{}"}return L==null?"":typeof L=="string"?/^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i.test(L)?JSON.stringify(L):L:String(L)}var Y=class extends u{constructor(){super(...arguments);this.id=""}_text(C,V={}){return l(this.hass.language,C,V)}render(){let{id:C,node:V,run:M}=this,r=M?.steps.filter(i=>i.node===C)??[],e=M?.visits[C]??0,t=Object.fromEntries(Object.entries(r.at(-1)?.details??{}).map(([i,A])=>[i||C,A]));return a`
      <section class="card">
        <h2>${N(C,V)}</h2>
        <p class="hint">
          ${this._text(g(V).label)}${V.enabled?"":` \xB7 ${this._text("disabled")}`}
          ${F1(this.hass,V)?a`· ${F1(this.hass,V)}`:m}
        </p>
        ${M?a`<p class="happened">${p2(this.hass,C,V,M)}</p>`:m}
        ${e>1?a`
              <p class="hint">${this._text("times",{count:e})}. ${this._text("last_visits")}:</p>
              <ul>
                ${r.slice(-5).reverse().map(i=>a`
                    <li>${R(this.hass,i.started)} · ${R2(this.hass,V,i)}</li>
                  `)}
              </ul>
            `:m}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${c1({[C]:V.config})}</pre>
          ${Object.keys(t).length?a`<h3>${this._text("measured")}</h3><pre>${c1(t)}</pre>`:m}
        </details>
      </section>
    `}};Y.styles=[P,V1,u1],n([v({attribute:!1})],Y.prototype,"hass",2),n([v({attribute:!1})],Y.prototype,"node",2),n([v({attribute:!1})],Y.prototype,"run",2),n([v()],Y.prototype,"id",2),Y=n([f("flow-details")],Y);var I=class extends u{constructor(){super(...arguments);this.runs=[];this.picked=!1}_text(C,V={}){return l(this.hass.language,C,V)}_tell(C,V){this.dispatchEvent(new CustomEvent(C,{detail:V}))}willUpdate(C){if(!C.has("flow"))return;(!(C.get("flow")?.flow_id===this.flow.flow_id)||!this.flow.nodes[this._start])&&(this._start=void 0)}get _starts(){return Object.keys(this.flow.nodes).filter(C=>g(this.flow.nodes[C]).starts)}_go(){this._tell("started"),this.hass.callService("flow","trigger",{node:this._start??this._starts[0]},{entity_id:this.flow.entity_id})}render(){let{flow:C}=this,V=this.hass.states[C.entity_id]?.state,M=this._starts;return a`
      <section class="card">
        <div class="start">
          ${M.length>1?a`
                <select aria-label=${this._text("start_from")}
                  @change=${r=>{this._start=r.target.value}}>
                  ${M.map(r=>a`
                      <option value=${r} ?selected=${r===this._start}>
                        ${N(r,C.nodes[r])}
                      </option>
                    `)}
                </select>
              `:m}
          <button class="main" ?disabled=${V==="unavailable"} @click=${this._go}>
            ${Z(e2)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
        ${this.runs.length?a`
              <div class="runs">${this.runs.map(r=>this._runRow(r))}</div>
              <p class="hint">${this._text(this.picked?"runs_help":"pick_node")}</p>
            `:a`<p class="hint">${this._text("no_runs")}</p>`}
      </section>
    `}_runRow(C){return a`
      <button class="run" aria-pressed=${C===this.chosen?"true":"false"}
        @click=${()=>this._tell("run-chosen",C)}>
        <span class="outcome-${C.outcome}">${Z(Z1[C.outcome])}</span>
        <span class="when">${R(this.hass,C.started,!0)}</span>
        <span class="how">
          ${this._text(`run_${C.outcome}`)}
          ${T2(this.hass,C)?a`· ${T2(this.hass,C)}`:m}
        </span>
        ${C.error?a`<span class="error">${C.error}</span>`:m}
      </button>
    `}};I.styles=[P,V1,u1],n([v({attribute:!1})],I.prototype,"hass",2),n([v({attribute:!1})],I.prototype,"flow",2),n([v({attribute:!1})],I.prototype,"runs",2),n([v({attribute:!1})],I.prototype,"chosen",2),n([v({type:Boolean})],I.prototype,"picked",2),n([h()],I.prototype,"_start",2),I=n([f("flow-runs")],I);var s2=class{constructor(H){this.all=[];this.choice="latest";this.flowId="";this.changed=H}get chosen(){if(this.choice!=="none")return this.choice==="latest"?this.all[0]:this.all.find(H=>H.run_id===this.choice)}get running(){return this.all.some(H=>!H.finished)}choose(H){let C=H===this.all[0];this.choice=H===this.chosen?"none":C?"latest":H.run_id,this.changed()}chooseLatest(){this.choice="latest",this.changed()}show(H){this.flowId=H,this.all=[],this.chooseLatest()}start(H){this.hass=H,this.unsubscribe=H.connection.subscribeMessage(({flow_id:C})=>{C===this.flowId&&this.soon()},{type:"flow/subscribe"})}stop(){clearTimeout(this.timer),this.unsubscribe?.then(H=>H()).catch(()=>{}),this.unsubscribe=void 0}async load(H=this.hass){clearTimeout(this.timer);let C=this.flowId;if(C){try{let V=await H.callWS({type:"flow/runs",flow_id:C});if(C!==this.flowId)return;this.all=V,this.changed()}catch{return}this.unsubscribe&&this.running&&this.soon(1e3)}}soon(H=100){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.load()},H)}};var D=class extends u{constructor(){super(...arguments);this.base="/flows";this.narrow=!1;this._changes=0;this._session=new x2(()=>this._changes++);this._runs=new s2(()=>this._changes++);this._unload=C=>{this._session.dirty&&!this._session.saving&&C.preventDefault()}}_text(C,V={}){return l(this.hass.language,C,V)}shouldUpdate(C){if(this._session.draft||C.size>1||!C.has("hass"))return!0;let V=C.get("hass"),M=[this.flow.entity_id,...Object.values(this.flow.nodes).flatMap(r=>r.config.entity_id??[])];return!V||V.language!==this.hass.language||V.locale!==this.hass.locale||M.some(r=>V.states[r]!==this.hass.states[r])}willUpdate(C){let V=this._session;C.has("flow")&&(C.get("flow")?.flow_id!==this.flow.flow_id&&(this._runs.show(this.flow.flow_id),this._node=void 0,V.close(),this.flow.flow_id||V.create(this.flow,this._text("new_flow"),this.narrow?null:{})),V.close(!0),this._runs.load(this.hass)),this._node&&!(V.draft??this.flow).nodes[this._node]&&(this._node=void 0)}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this._unload),this.hasUpdated&&this._runs.start(this.hass)}firstUpdated(){this._runs.start(this.hass)}disconnectedCallback(){super.disconnectedCallback(),this._runs.stop(),window.removeEventListener("beforeunload",this._unload)}_edit(){let C=this.narrow?this.flow.layout:this._canvas.places;this._session.open(this.hass,this.flow,C,()=>this.flow)}_cancel(){this._session.dirty&&!this._session.leaving?this._session.set({leaving:!0}):this._leave()}_leave(){this.flow.flow_id?this._session.close():F(this.base)}async _save(){let C=this.narrow?this._session.draft.layout:this._canvas.places,V=await this._session.save(this.hass,C);V&&F(`${this.base}/${encodeURIComponent(V)}`,!0)}async _delete(){await this._session.remove(this.hass)&&F(this.base,!0)}async _arrange(){this._session.change({...this._session.draft,layout:null}),await this.updateComplete,await this._canvas.updateComplete,this._session.place(this._canvas.places)}async _choose(C){this._node=C,await this.updateComplete,await this._canvas.updateComplete,this._node&&this._canvas.show(this._node)}_link(C,V){this._session.change(v2(this._session.draft,C,V))}_toggle(C){let V=C.target.checked;this.hass.callService("flow",V?"turn_on":"turn_off",{},{entity_id:this.flow.entity_id})}render(){let C=this._session,{draft:V}=C;return a`
      <header>${V?this._editHeader(V):this._viewHeader()}</header>
      <main>
        <flow-canvas
          .editing=${!!V}
          .hass=${this.hass}
          .flow=${V??this.flow}
          .run=${V?void 0:this._runs.chosen}
          .selected=${this._node}
          .narrow=${this.narrow}
          @node-selected=${M=>{this._node=M.detail}}
          @node-moved=${({detail:{id:M,x:r,y:e}})=>{C.change({...V,layout:{...V.layout,[M]:[r,e]}},`move ${M}`)}}
          @node-removed=${M=>C.change($1(V,M.detail))}
          @connected=${M=>this._link(M.detail,!0)}
          @disconnected=${M=>this._link(M.detail,!1)}
        ></flow-canvas>
        <aside class=${V?"wide":""}>${V?this._editAside():this._viewAside()}</aside>
      </main>
    `}_editHeader(C){let{saving:V,canUndo:M}=this._session;return a`
      <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
        ?disabled=${V} @click=${this._cancel}>
        ${Z(A1)}
      </button>
      <h1>${this._text("edit_title",{name:C.alias})}</h1>
      <button class="round" title=${this._text("undo")} aria-label=${this._text("undo")}
        ?disabled=${V||!M} @click=${()=>this._session.undo()}>
        ${Z(f5)}
      </button>
      <button class="main" ?disabled=${V||this._session.outdated(this.flow)} @click=${this._save}>
        ${this._text("save")}
      </button>
    `}_editAside(){return a`
      <flow-editor
        .hass=${this.hass}
        .session=${this._session}
        .flow=${this.flow}
        .node=${this._node}
        .running=${this._runs.running}
        .narrow=${this.narrow}
        @node-added=${C=>this._choose(C.detail)}
        @arrange=${this._arrange}
        @leave=${this._leave}
        @delete=${this._delete}
      ></flow-editor>
    `}_viewHeader(){let C=this.flow,V=this.hass.states[C.entity_id]?.state;return a`
      <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
        @click=${()=>F(this.base)}>
        ${Z(M2)}
      </button>
      <h1>${C.alias}</h1>
      <button class="round" title=${this._text("edit")} aria-label=${this._text("edit")}
        @click=${this._edit}>
        ${Z(x5)}
      </button>
      <label class="switch">
        <input type="checkbox" role="switch" .checked=${V==="on"}
          ?disabled=${V!=="on"&&V!=="off"}
          aria-label=${this._text("switch",{name:C.alias})}
          @change=${this._toggle} />
        <span class="track"></span>
      </label>
    `}_viewAside(){let{error:C}=this._session,V=this._node;return a`
      ${C?a`<section class="card error" role="alert">${C}</section>`:m}
      ${V?a`
            <flow-details .hass=${this.hass} .id=${V} .node=${this.flow.nodes[V]}
              .run=${this._runs.chosen}></flow-details>
          `:m}
      <flow-runs
        .hass=${this.hass}
        .flow=${this.flow}
        .runs=${this._runs.all}
        .chosen=${this._runs.chosen}
        .picked=${!!V}
        @run-chosen=${M=>this._runs.choose(M.detail)}
        @started=${()=>this._runs.chooseLatest()}
      ></flow-runs>
    `}};D.styles=[P,V1,O`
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
      /* The settings of Home Assistant need more room. */
      aside.wide {
        width: 420px;
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) flow-canvas {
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
      section.error {
        flex: none;
        padding: 12px 16px;
        color: var(--bad);
        overflow-wrap: anywhere;
      }
    `],n([v({attribute:!1})],D.prototype,"hass",2),n([v({attribute:!1})],D.prototype,"flow",2),n([v()],D.prototype,"base",2),n([v({type:Boolean,reflect:!0})],D.prototype,"narrow",2),n([h()],D.prototype,"_node",2),n([h()],D.prototype,"_changes",2),n([C2("flow-canvas")],D.prototype,"_canvas",2),D=n([f("flow-view")],D);var r0={flow_id:"",entity_id:"",alias:"",description:null,mode:"single",nodes:{},layout:null,last_run:null},U=class extends u{constructor(){super(...arguments);this.narrow=!1;this._unsubscribe=[]}get _base(){return this.route?.prefix??"/flows"}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._connect()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer);for(let C of this._unsubscribe)C.then(V=>V()).catch(()=>{});this._unsubscribe=[]}firstUpdated(){this._connect()}_connect(){let{connection:C}=this.hass,V=()=>{clearTimeout(this._timer),this._timer=setTimeout(()=>{this._load()},200)};this._unsubscribe=[C.subscribeEvents(V,"flows_reloaded"),C.subscribeMessage(V,{type:"flow/subscribe"})],this._load()}_changed(C,V){return C.states[V.entity_id]!==this.hass.states[V.entity_id]}shouldUpdate(C){if(this._open||C.size>1||!C.has("hass"))return!0;let V=C.get("hass");return!V||V.language!==this.hass.language||!this._data||this._data.flows.some(M=>this._changed(V,M))}async _load(){try{let C=await this.hass.callWS({type:"flow/list"}),V=new Map(this._data?.flows.map(M=>[M.flow_id,M]));for(let M of C.flows){let r=V.get(M.flow_id);r&&JSON.stringify(r.nodes)===JSON.stringify(M.nodes)&&(M.nodes=r.nodes)}this._data=C,this._error=void 0}catch(C){this._error=X(C)}}get _open(){let C=this.route?.path.split("/")[1];return C?decodeURIComponent(C):void 0}_find(C){return this._data?.flows.find(V=>V.flow_id===C)}updated(){let C=this._open;!this._data||!C||C==="-"||C===this._gone||this._find(C)||this._load().then(()=>{this._find(C)||(this._gone=C)})}render(){if(this.route?.path===`/${D1.import}`)return a`
        <flow-import .hass=${this.hass} .base=${this._base} .narrow=${this.narrow}></flow-import>
      `;let C=this._open,V=this.route?.path===`/${D1.new}`?r0:this._find(C);return V?a`
        <flow-view
          .hass=${this.hass}
          .flow=${V}
          .base=${this._base}
          .narrow=${this.narrow}
        ></flow-view>
      `:a`
      <flow-list
        .hass=${this.hass}
        .data=${this._data}
        .error=${this._error}
        .base=${this._base}
        .narrow=${this.narrow}
        .searching=${!!C&&C!==this._gone}
        .gone=${!!C&&C===this._gone}
      ></flow-list>
    `}};U.styles=O`
    :host {
      display: block;
      height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      overflow: auto;
      background: var(--primary-background-color, #fafafa);
    }
  `,n([v({attribute:!1})],U.prototype,"hass",2),n([v({type:Boolean,reflect:!0})],U.prototype,"narrow",2),n([v({attribute:!1})],U.prototype,"route",2),n([h()],U.prototype,"_data",2),n([h()],U.prototype,"_error",2),n([h()],U.prototype,"_gone",2),U=n([f("flow-panel")],U);export{U as FlowPanel};
