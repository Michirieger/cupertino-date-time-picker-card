function t(t,e,i,s){var n,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,i,r):n(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:l,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,_=m.trustedTypes,f=_?_.emptyScript:"",g=m.reactiveElementPolyfillSupport,v=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&h(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??b)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,g?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,A=t=>t,E=x.trustedTypes,S=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+T,M=`<${k}>`,P=document,O=()=>P.createComment(""),H=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,N="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,D=/>/g,j=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,L=/"/g,B=/^(?:script|style|textarea|title)$/i,W=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),F=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),V=new WeakMap,K=P.createTreeWalker(P,129);function Z(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=z;for(let e=0;e<i;e++){const i=t[e];let a,l,h=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===z?"!--"===l[1]?r=R:void 0!==l[1]?r=D:void 0!==l[2]?(B.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=j):void 0!==l[3]&&(r=j):r===j?">"===l[0]?(r=n??z,h=-1):void 0===l[1]?h=-2:(h=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?j:'"'===l[3]?L:I):r===L||r===I?r=j:r===R||r===D?r=z:(r=j,n=void 0);const d=r===j&&t[e+1].startsWith("/>")?" ":"";o+=r===z?i+M:h>=0?(s.push(a),i.slice(0,h)+C+i.slice(h)+T+d):i+T+(-2===h?e:d)}return[Z(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class J{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[l,h]=Y(t,e);if(this.el=J.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=K.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(C)){const e=h[o++],i=s.getAttribute(t).split(T),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?et:"?"===r[1]?it:"@"===r[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(T)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(B.test(s.tagName)){const t=s.textContent.split(T),e=t.length-1;if(e>0){s.textContent=E?E.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],O()),K.nextNode(),a.push({type:2,index:++n});s.append(t[e],O())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(T,t+1));)a.push({type:7,index:n}),t+=T.length-1}n++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===F)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=H(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=G(t,n._$AS(t,e.values),n,s)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);K.currentNode=s;let n=K.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new Q(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new nt(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=K.nextNode(),o++)}return K.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),H(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&H(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new X(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new J(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new Q(this.O(O()),this.O(O()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=G(this,t,e,0),o=!H(t)||t!==this._$AH&&t!==F,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=G(this,s[i+r],e,r),a===F&&(a=this._$AH[r]),o||=!H(a)||a!==this._$AH[r],a===q?t=q:t!==q&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends tt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??q)===F)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const ot=x.litHtmlPolyfillSupport;ot?.(J,Q),(x.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class at extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new Q(e.insertBefore(O(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}at._$litElement$=!0,at.finalized=!0,rt.litElementHydrateSupport?.({LitElement:at});const lt=rt.litElementPolyfillSupport;lt?.({LitElement:at}),(rt.litElementVersions??=[]).push("4.2.2");const ht={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:b},ct=(t=ht,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function dt(t){return(e,i)=>"object"==typeof i?ct(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return dt({...t,state:!0,attribute:!1})}class ut extends at{constructor(){super(...arguments),this.items=[],this.value=0,this.loop=!1,this.itemHeight=34,this.visibleCount=5,this.align="center",this.label="",this._touching=!1,this._interacting=!1,this._lastCenter=-1,this._itemEls=[],this._onScroll=()=>{this._interacting=!0,this._raf||(this._raf=requestAnimationFrame(()=>{this._raf=void 0,this._paint()})),window.clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>this._settle(),150)},this._onScrollEnd=()=>{window.clearTimeout(this._settleTimer),this._settle()},this._onTouchStart=()=>{this._touching=!0,this._interacting=!0},this._onTouchEnd=()=>{this._touching=!1,window.clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>this._settle(),150)}}get _repeats(){return this.loop?9:1}get _viewport(){return this.renderRoot.querySelector(".viewport")}get _padding(){return(this.visibleCount-1)/2*this.itemHeight}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._settleTimer),this._raf&&cancelAnimationFrame(this._raf)}updated(t){(t.has("items")||t.has("loop"))&&(this._itemEls=Array.from(this.renderRoot.querySelectorAll(".item"))),(t.has("value")||t.has("items")||t.has("loop"))&&!this._interacting&&this._scrollToValue(!1)}_scrollToValue(t){const e=this._viewport,i=this.items.length;if(!e||!i)return;const s=this.items.findIndex(t=>t.value===this.value);if(s<0)return;const n=(Math.floor(this._repeats/2)*i+s)*this.itemHeight;Math.abs(e.scrollTop-n)<1||(e.scrollTo({top:n,behavior:t?"smooth":"instant"}),this._lastCenter=Math.round(n/this.itemHeight)),this._paint()}_paint(){const t=this._viewport;if(!t)return;const e=this.itemHeight,i=t.scrollTop/e,s=Math.round(i),n=Math.ceil(this.visibleCount/2)+1;s!==this._lastCenter&&-1!==this._lastCenter&&this._interacting&&this.dispatchEvent(new CustomEvent("wheel-tick",{bubbles:!0,composed:!0})),this._lastCenter=s;const o=Math.max(0,s-n-2),r=Math.min(this._itemEls.length-1,s+n+2);for(let t=o;t<=r;t++){const o=this._itemEls[t],r=t-i,a=Math.abs(r);if(a>n){o.style.visibility="hidden";continue}const l=Math.max(-90,Math.min(90,21*r)),h=(Math.sin(l*Math.PI/180)*(180/Math.PI/21)-r)*e;o.style.visibility="visible",o.style.transform=`translateY(${h}px) rotateX(${-l}deg)`,o.style.opacity=String(Math.max(0,1-.3*a)),o.classList.toggle("selected",t===s)}}_settle(){if(this._touching)return;const t=this._viewport,e=this.items.length;if(!t||!e)return;const i=this.itemHeight,s=Math.round(t.scrollTop/i);if(Math.abs(t.scrollTop-s*i)>1)return void t.scrollTo({top:s*i,behavior:"smooth"});const n=this.items[(s%e+e)%e];if(this.loop){const n=Math.floor(this._repeats/2)*e+s%e;n!==s&&(t.scrollTo({top:n*i,behavior:"instant"}),this._lastCenter=n,this._paint())}this._interacting=!1,n.value!==this.value&&(this.value=n.value,this.dispatchEvent(new CustomEvent("wheel-change",{detail:{value:n.value},bubbles:!0,composed:!0})))}_onItemClick(t){const e=this._viewport;e&&(this._interacting=!0,e.scrollTo({top:t*this.itemHeight,behavior:"smooth"}))}_onKeyDown(t){const e=this._viewport;if(!e)return;const i={ArrowUp:-1,ArrowDown:1,PageUp:-3,PageDown:3}[t.key];void 0!==i&&(t.preventDefault(),this._interacting=!0,e.scrollBy({top:i*this.itemHeight,behavior:"smooth"}))}render(){const t=[];for(let e=0;e<this._repeats;e++)t.push(...this.items);const e=this._padding,i=this.items.find(t=>t.value===this.value);return W`
      <div
        class="viewport"
        style="height:${this.itemHeight*this.visibleCount}px;--item-height:${this.itemHeight}px"
        tabindex="0"
        role="spinbutton"
        aria-label=${this.label}
        aria-valuetext=${i?.label??""}
        @scroll=${this._onScroll}
        @scrollend=${this._onScrollEnd}
        @touchstart=${this._onTouchStart}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @keydown=${this._onKeyDown}
      >
        <div style="height:${e}px"></div>
        ${t.map((t,e)=>W`<div class="item" @click=${()=>this._onItemClick(e)}>${t.label}</div>`)}
        <div style="height:${e}px"></div>
      </div>
    `}}ut.styles=r`
    :host {
      display: block;
      position: relative;
      flex: 1 1 0;
      min-width: 0;
    }
    .viewport {
      position: relative;
      overflow-y: scroll;
      overflow-x: hidden;
      scroll-snap-type: y mandatory;
      overscroll-behavior: contain;
      scrollbar-width: none;
      perspective: 900px;
      outline: none;
      -webkit-overflow-scrolling: touch;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%);
      mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%);
      touch-action: pan-y;
      cursor: grab;
    }
    .viewport::-webkit-scrollbar {
      display: none;
    }
    .viewport:focus-visible {
      -webkit-mask-image: none;
      mask-image: none;
    }
    .item {
      height: var(--item-height);
      line-height: var(--item-height);
      scroll-snap-align: center;
      padding: 0 14px;
      text-align: center;
      font-size: var(--ctp-wheel-font-size, 21px);
      font-weight: 400;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.01em;
      color: var(--ctp-wheel-text-color, var(--primary-text-color));
      white-space: nowrap;
      backface-visibility: hidden;
      transform-origin: center center;
      user-select: none;
      -webkit-user-select: none;
      will-change: transform, opacity;
    }
    :host([align="end"]) .item {
      text-align: right;
    }
    :host([align="start"]) .item {
      text-align: left;
    }
  `,t([dt({attribute:!1})],ut.prototype,"items",void 0),t([dt({attribute:!1})],ut.prototype,"value",void 0),t([dt({type:Boolean})],ut.prototype,"loop",void 0),t([dt({type:Number,attribute:"item-height"})],ut.prototype,"itemHeight",void 0),t([dt({type:Number,attribute:"visible-count"})],ut.prototype,"visibleCount",void 0),t([dt({reflect:!0})],ut.prototype,"align",void 0),t([dt()],ut.prototype,"label",void 0),customElements.get("ctp-wheel-column")||customElements.define("ctp-wheel-column",ut);const mt=["input_datetime","time"],_t=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function ft(t){return t.split(".")[0]}function gt(t){if(!t)return null;const{state:e,attributes:i}=t;if("unavailable"===e||"unknown"===e||!e)return null;if(void 0!==i.hour&&void 0!==i.minute)return{h:Number(i.hour),m:Number(i.minute),s:Number(i.second??0)};const s=e.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);return s?{h:Number(s[1]),m:Number(s[2]),s:Number(s[3]??0)}:null}function vt(t){const e=t=>String(t).padStart(2,"0");return`${e(t.h)}:${e(t.m)}:${e(t.s)}`}function yt(t,e,i){return!(!t||!e)&&(t.h===e.h&&t.m===e.m&&t.s===e.s)}function bt(t){return t?.locale?.language||t?.language||navigator.language||"en"}function $t(t,e,i){const s=Math.round(t/e)*e;return s>=i?i-e:s}const wt={en:{done:"Done",cancel:"Cancel",unavailable:"Unavailable",no_entity:"Select an input_datetime or time entity",not_found:"Entity not found",no_time:"This input_datetime has no time component",wrong_domain:"Only input_datetime and time entities are supported",entity:"Entity",name:"Name",icon:"Icon",icon_color:"Icon color",hour_format:"Hour format",minute_step:"Minute interval",show_seconds:"Show seconds",display_mode:"Display",apply_mode:"Apply value",secondary_info:"Secondary information",haptics:"Haptic feedback",hf_auto:"Automatic (user profile)",hf_12:"12 hours (AM/PM)",hf_24:"24 hours",dm_expandable:"Expandable (tap the time)",dm_inline:"Always open",am_auto:"Automatically after scrolling",am_confirm:"With Done button",si_none:"None","si_last-changed":"Last changed","si_last-updated":"Last updated"},de:{done:"Fertig",cancel:"Abbrechen",unavailable:"Nicht verfügbar",no_entity:"Wähle eine input_datetime- oder time-Entität",not_found:"Entität nicht gefunden",no_time:"Dieses input_datetime hat keine Uhrzeit",wrong_domain:"Nur input_datetime- und time-Entitäten werden unterstützt",entity:"Entität",name:"Name",icon:"Symbol",icon_color:"Symbolfarbe",hour_format:"Stundenformat",minute_step:"Minutenschritte",show_seconds:"Sekunden anzeigen",display_mode:"Darstellung",apply_mode:"Wert übernehmen",secondary_info:"Zusatzinformation",haptics:"Haptisches Feedback",hf_auto:"Automatisch (Benutzerprofil)",hf_12:"12 Stunden (AM/PM)",hf_24:"24 Stunden",dm_expandable:"Ausklappbar (Uhrzeit antippen)",dm_inline:"Immer geöffnet",am_auto:"Automatisch nach dem Scrollen",am_confirm:"Mit Fertig-Button",si_none:"Keine","si_last-changed":"Zuletzt geändert","si_last-updated":"Zuletzt aktualisiert"}};function xt(t,e){const i=bt(t).split("-")[0];return wt[i]?.[e]??wt.en[e]??e}class At extends at{constructor(){super(...arguments),this._computeLabel=t=>xt(this.hass,t.name)}setConfig(t){this._config=t}_schema(){const t=t=>xt(this.hass,t);return[{name:"entity",required:!0,selector:{entity:{domain:["input_datetime","time"]}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"icon_color",selector:{ui_color:{default_color:"blue"}}},{type:"grid",name:"",schema:[{name:"hour_format",selector:{select:{mode:"dropdown",options:["auto","24","12"].map(e=>({value:e,label:t(`hf_${e}`)}))}}},{name:"minute_step",selector:{number:{min:1,max:30,step:1,mode:"box"}}}]},{type:"grid",name:"",schema:[{name:"display_mode",selector:{select:{mode:"dropdown",options:["expandable","inline"].map(e=>({value:e,label:t(`dm_${e}`)}))}}},{name:"apply_mode",selector:{select:{mode:"dropdown",options:["auto","confirm"].map(e=>({value:e,label:t(`am_${e}`)}))}}}]},{name:"secondary_info",selector:{select:{mode:"dropdown",options:["none","last-changed","last-updated"].map(e=>({value:e,label:t(`si_${e}`)}))}}},{type:"grid",name:"",schema:[{name:"show_seconds",selector:{boolean:{}}},{name:"haptics",selector:{boolean:{}}}]}]}_valueChanged(t){const e={...t.detail.value};for(const t of Object.keys(e))""!==e[t]&&void 0!==e[t]||delete e[t];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return q;const t={hour_format:"auto",minute_step:1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",show_seconds:!1,haptics:!0,...this._config};return W`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}t([dt({attribute:!1})],At.prototype,"hass",void 0),t([pt()],At.prototype,"_config",void 0),customElements.get("cupertino-time-picker-card-editor")||customElements.define("cupertino-time-picker-card-editor",At);const Et="cupertino-time-picker-card",St=t=>String(t).padStart(2,"0");class Ct extends at{constructor(){super(...arguments),this._expanded=!1,this._draft=null,this._sent=null}static getConfigElement(){return document.createElement(`${Et}-editor`)}static getStubConfig(t){return{entity:Object.keys(t.states).find(e=>"input_datetime"===ft(e)&&t.states[e].attributes.has_time||"time"===ft(e))??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(t.entity&&!mt.includes(ft(t.entity)))throw new Error("Only input_datetime and time entities are supported");this._config={hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0,...t},this._expanded="inline"===this._config.display_mode}getCardSize(){return this._expanded?5:1}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._applyTimer),window.clearTimeout(this._pendingTimer)}updated(t){t.has("hass")&&this.toggleAttribute("dark",!!this.hass?.themes?.darkMode)}willUpdate(t){if(t.has("hass")&&this._sent){yt(gt(this._stateObj),this._sent)&&(this._sent=null,this._draft=null,window.clearTimeout(this._pendingTimer))}}get _stateObj(){return this._config?.entity?this.hass?.states[this._config.entity]:void 0}get _twelveHour(){return function(t,e){if("12"===t)return!0;if("24"===t)return!1;const i=e?.locale?.time_format;if("12"===i)return!0;if("24"===i)return!1;const s="system"===i?void 0:bt(e);try{const t=new Intl.DateTimeFormat(s,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}catch{return!1}}(this._config?.hour_format,this.hass)}get _minuteStep(){const t=Number(this._config?.minute_step)||1;return Math.min(30,Math.max(1,Math.round(t)))}get _value(){if(this._draft)return this._draft;const t=gt(this._stateObj);return t?{h:t.h,m:$t(t.m,this._minuteStep,60),s:this._config?.show_seconds?t.s:0}:null}_error(){if(!this._config?.entity)return xt(this.hass,"no_entity");const t=this._stateObj;return t?"input_datetime"===ft(t.entity_id)&&!1===t.attributes.has_time?xt(this.hass,"no_time"):null:`${xt(this.hass,"not_found")}: ${this._config.entity}`}get _unavailable(){const t=this._stateObj?.state;return!t||"unavailable"===t||"unknown"===t}_toggle(){"inline"===this._config?.display_mode||this._unavailable||(this._expanded&&"confirm"===this._config?.apply_mode?this._cancel():(this._expanded=!this._expanded,this._haptic("light")))}_moreInfo(){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this._config?.entity},bubbles:!0,composed:!0}))}_haptic(t){!1!==this._config?.haptics&&this.dispatchEvent(new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0}))}_onWheelChange(t,e){const i=this._value;if(!i)return;const s={...i};if("period"===t){const t=i.h>=12;"pm"!==e||t||(s.h=i.h+12),"am"===e&&t&&(s.h=i.h-12)}else if("h"===t&&this._twelveHour){const t=i.h>=12,n=Number(e)%12;s.h=t?n+12:n}else s[t]=Number(e);this._draft=s,"confirm"!==this._config?.apply_mode&&(window.clearTimeout(this._applyTimer),this._applyTimer=window.setTimeout(()=>this._apply(),900))}async _apply(){window.clearTimeout(this._applyTimer);const t=this._draft,e=this._stateObj;if(!t||!e||!this.hass)return;if(yt(gt(e),t))return void(this._draft=null);const i=vt(t),s=ft(e.entity_id);this._sent=t,window.clearTimeout(this._pendingTimer),this._pendingTimer=window.setTimeout(()=>{this._sent=null,this._draft=null},5e3);try{"time"===s?await this.hass.callService("time","set_value",{entity_id:e.entity_id,time:i}):await this.hass.callService("input_datetime","set_datetime",{entity_id:e.entity_id,time:i}),this._haptic("success")}catch(t){this._sent=null,this._draft=null,this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:String(t?.message??t)},bubbles:!0,composed:!0}))}}_confirm(){this._apply(),"inline"!==this._config?.display_mode&&(this._expanded=!1)}_cancel(){this._draft=null,"inline"!==this._config?.display_mode&&(this._expanded=!1)}_wheels(t){const e=this._twelveHour,i=this._minuteStep,s=e?Array.from({length:12},(t,e)=>({value:0===e?12:e,label:String(0===e?12:e)})):Array.from({length:24},(t,e)=>({value:e,label:St(e)})),n=Array.from({length:Math.ceil(60/i)},(t,e)=>({value:e*i,label:St(e*i)})),o=Array.from({length:60},(t,e)=>({value:e,label:St(e)})),[r,a]=function(t){const e=e=>{try{const i=new Intl.DateTimeFormat(bt(t),{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,e));return i.find(t=>"dayPeriod"===t.type)?.value}catch{return}};return[e(9)||"AM",e(21)||"PM"]}(this.hass),l=e?t.h%12==0?12:t.h%12:t.h;return W`
      <div class="wheels" @wheel-tick=${()=>this._haptic("selection")}>
        <div class="band"></div>
        <ctp-wheel-column
          align="end"
          label="Hour"
          loop
          .items=${s}
          .value=${l}
          @wheel-change=${t=>this._onWheelChange("h",t.detail.value)}
        ></ctp-wheel-column>
        <ctp-wheel-column
          align=${this._config?.show_seconds||e?"center":"start"}
          label="Minute"
          .loop=${n.length>5}
          .items=${n}
          .value=${t.m}
          @wheel-change=${t=>this._onWheelChange("m",t.detail.value)}
        ></ctp-wheel-column>
        ${this._config?.show_seconds?W`<ctp-wheel-column
              align=${e?"center":"start"}
              label="Second"
              loop
              .items=${o}
              .value=${t.s}
              @wheel-change=${t=>this._onWheelChange("s",t.detail.value)}
            ></ctp-wheel-column>`:q}
        ${e?W`<ctp-wheel-column
              align="start"
              label="AM/PM"
              .items=${[{value:"am",label:r},{value:"pm",label:a}]}
              .value=${t.h>=12?"pm":"am"}
              @wheel-change=${t=>this._onWheelChange("period",t.detail.value)}
            ></ctp-wheel-column>`:q}
      </div>
    `}_secondary(){const t=this._config?.secondary_info,e=this._stateObj;if(!e||!t||"none"===t)return q;const i="last-updated"===t?e.last_updated:e.last_changed;return W`<span class="secondary">
      <ha-relative-time .hass=${this.hass} .datetime=${i} capitalize></ha-relative-time>
    </span>`}render(){if(!this._config||!this.hass)return q;const t=this._error(),e=this._stateObj,i=this._config.name??e?.attributes.friendly_name??this._config.entity??"",s=function(t){return t&&"none"!==t?_t.has(t)?"disabled"===t?"var(--disabled-color, #bdbdbd)":`var(--${t}-color)`:t:"var(--blue-color, #2196f3)"}(this._config.icon_color),n=this._value,o=this._unavailable,r="inline"===this._config.display_mode,a=this._expanded&&!!n&&!t,l="confirm"===this._config.apply_mode,h=n?function(t,e,i,s){const n=new Date(2e3,0,1,t.h,t.m,t.s);try{return new Intl.DateTimeFormat(bt(s),{hour:e?"numeric":"2-digit",minute:"2-digit",second:i?"2-digit":void 0,hourCycle:e?"h12":"h23"}).format(n)}catch{return vt(t).slice(0,i?8:5)}}(n,this._twelveHour,!!this._config.show_seconds,this.hass):"– –:– –";return W`
      <ha-card class=${a?"expanded":""} style="--ctp-color:${s}">
        <div class="container">
          <div class="row">
            <div
              class="shape ${o||t?"disabled":""}"
              role="button"
              tabindex="0"
              aria-label=${i}
              @click=${this._moreInfo}
              @keydown=${t=>("Enter"===t.key||" "===t.key)&&this._moreInfo()}
            >
              <ha-state-icon
                .hass=${this.hass}
                .stateObj=${e}
                .icon=${this._config.icon||(e?void 0:"mdi:clock-outline")}
              ></ha-state-icon>
            </div>
            <div class="info">
              <span class="primary">${i}</span>
              ${t?W`<span class="secondary error">${t}</span>`:o?W`<span class="secondary">${xt(this.hass,"unavailable")}</span>`:this._secondary()}
            </div>
            ${t?q:W`<button
                  class="pill ${a?"active":""} ${this._draft?"draft":""}"
                  ?disabled=${o}
                  ?inert=${r}
                  aria-expanded=${a?"true":"false"}
                  @click=${this._toggle}
                >
                  ${h}
                </button>`}
          </div>
          <div class="collapse ${a?"open":""}">
            <div class="collapse-inner">
              ${a&&n?W`
                    ${this._wheels(n)}
                    ${l?W`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>
                            ${xt(this.hass,"cancel")}
                          </button>
                          <button class="text-button strong" ?disabled=${!this._draft} @click=${this._confirm}>
                            ${xt(this.hass,"done")}
                          </button>
                        </div>`:q}
                  `:q}
            </div>
          </div>
        </div>
      </ha-card>
    `}}Ct.styles=r`
    :host {
      --spacing: var(--mush-spacing, 10px);
      --icon-size: var(--mush-icon-size, 36px);
      --icon-border-radius: var(--mush-icon-border-radius, 50%);
      --primary-font-size: var(--mush-card-primary-font-size, 14px);
      --primary-font-weight: var(--mush-card-primary-font-weight, bold);
      --primary-line-height: var(--mush-card-primary-line-height, 20px);
      --secondary-font-size: var(--mush-card-secondary-font-size, 12px);
      --secondary-font-weight: var(--mush-card-secondary-font-weight, bolder);
      --secondary-line-height: var(--mush-card-secondary-line-height, 16px);
      --cupertino-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue",
        var(--ha-font-family-body, Roboto), sans-serif;
      /* iOS "tertiarySystemFill" */
      --ctp-fill: rgba(118, 118, 128, 0.12);
      --ctp-band: rgba(118, 118, 128, 0.12);
      display: block;
      height: 100%;
    }
    :host([dark]) {
      --ctp-fill: rgba(118, 118, 128, 0.24);
      --ctp-band: rgba(118, 118, 128, 0.24);
    }
    ha-card {
      height: 100%;
      box-sizing: border-box;
      overflow: hidden;
      transition: box-shadow 180ms ease-in-out, border-color 180ms ease-in-out;
    }
    .container {
      display: flex;
      flex-direction: column;
      padding: var(--spacing);
      box-sizing: border-box;
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--spacing);
      min-height: var(--icon-size);
    }

    /* Mushroom shape icon */
    .shape {
      position: relative;
      flex: none;
      width: var(--icon-size);
      height: var(--icon-size);
      border-radius: var(--icon-border-radius);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--ctp-color);
      background-color: color-mix(in srgb, var(--ctp-color) 20%, transparent);
      transition: background-color 280ms ease-in-out, color 280ms ease-in-out, transform 120ms ease;
      outline: none;
      --mdc-icon-size: var(--mush-icon-symbol-size, 0.667em);
      font-size: var(--icon-size);
    }
    .shape:active {
      transform: scale(0.94);
    }
    .shape:focus-visible {
      box-shadow: 0 0 0 2px var(--ctp-color);
    }
    .shape.disabled {
      color: var(--disabled-text-color, var(--disabled-color));
      background-color: color-mix(in srgb, var(--disabled-text-color, #9e9e9e) 20%, transparent);
    }
    .shape ha-state-icon {
      display: flex;
      line-height: 0;
    }

    .info {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .primary,
    .secondary {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .primary {
      font-size: var(--primary-font-size);
      font-weight: var(--primary-font-weight);
      line-height: var(--primary-line-height);
      color: var(--primary-text-color);
    }
    .secondary {
      font-size: var(--secondary-font-size);
      font-weight: var(--secondary-font-weight);
      line-height: var(--secondary-line-height);
      color: var(--secondary-text-color);
    }
    .secondary.error {
      color: var(--error-color, #db4437);
      white-space: normal;
    }

    /* iOS compact time "pill" */
    .pill {
      flex: none;
      appearance: none;
      border: none;
      margin: 0;
      padding: 6px 11px;
      border-radius: 8px;
      background: var(--ctp-fill);
      color: var(--primary-text-color);
      font-family: var(--cupertino-font);
      font-size: 17px;
      line-height: 22px;
      font-weight: 400;
      letter-spacing: -0.01em;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition: color 180ms ease, background-color 180ms ease, transform 120ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .pill:active:not([disabled]) {
      transform: scale(0.96);
    }
    .pill:focus-visible {
      outline: 2px solid var(--ctp-color);
      outline-offset: 1px;
    }
    .pill.active,
    .pill.draft {
      color: var(--ctp-color);
    }
    .pill[disabled] {
      color: var(--disabled-text-color, #9e9e9e);
      cursor: default;
    }
    .pill[inert] {
      cursor: default;
    }

    /* Expand / collapse */
    .collapse {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 320ms cubic-bezier(0.32, 0.72, 0, 1);
    }
    .collapse.open {
      grid-template-rows: 1fr;
    }
    .collapse-inner {
      min-height: 0;
      overflow: hidden;
    }
    .collapse.open .collapse-inner {
      animation: fade-in 260ms ease 60ms both;
    }
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    /* Wheels */
    .wheels {
      position: relative;
      display: flex;
      justify-content: center;
      max-width: 320px;
      margin: var(--spacing) auto 0;
      font-family: var(--cupertino-font);
    }
    .band {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 34px;
      transform: translateY(-50%);
      border-radius: 8px;
      background: var(--ctp-band);
      pointer-events: none;
    }
    ctp-wheel-column {
      max-width: 96px;
    }

    .actions {
      display: flex;
      justify-content: space-between;
      max-width: 320px;
      margin: 4px auto 0;
    }
    .text-button {
      appearance: none;
      border: none;
      background: none;
      padding: 8px 6px;
      font-family: var(--cupertino-font);
      font-size: 17px;
      color: var(--ctp-color);
      cursor: pointer;
      border-radius: 8px;
    }
    .text-button.strong {
      font-weight: 600;
    }
    .text-button[disabled] {
      opacity: 0.35;
      cursor: default;
    }
    .text-button:focus-visible {
      outline: 2px solid var(--ctp-color);
    }
  `,t([dt({attribute:!1})],Ct.prototype,"hass",void 0),t([pt()],Ct.prototype,"_config",void 0),t([pt()],Ct.prototype,"_expanded",void 0),t([pt()],Ct.prototype,"_draft",void 0),customElements.get(Et)||customElements.define(Et,Ct);const Tt=window;Tt.customCards=Tt.customCards||[],Tt.customCards.some(t=>t.type===Et)||Tt.customCards.push({type:Et,name:"Cupertino Time Picker Card",description:"iOS-style wheel time picker for input_datetime and time entities, in Mushroom style.",preview:!0,documentationURL:"https://github.com/Michirieger/cupertino-time-picker-card"}),console.info("%c CUPERTINO-TIME-PICKER-CARD %c 1.0.0 ","color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px","color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px");export{Ct as CupertinoTimePickerCard};
