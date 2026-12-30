function e(e,t,i,n){var o,a=arguments.length,s=a<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,n);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=o.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new a(i,e,n)},r=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,n))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,_=globalThis,p=_.trustedTypes,f=p?p.emptyScript:"",g=_.reactiveElementPolyfillSupport,y=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},b=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&c(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:o}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const a=n?.call(this);o?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...h(e),...m(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,n)=>{if(i)e.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of n){const n=document.createElement("style"),o=t.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,e.appendChild(n)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=n;const a=o.fromAttribute(t,e.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,t,i,n=!1,o){if(void 0!==e){const a=this.constructor;if(!1===n&&(o=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??b)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:o},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==o||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[y("elementProperties")]=new Map,k[y("finalized")]=new Map,g?.({ReactiveElement:k}),(_.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,$=e=>e,x=A.trustedTypes,M=x?x.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+E,T=`<${z}>`,C=document,P=()=>C.createComment(""),D=e=>null===e||"object"!=typeof e&&"function"!=typeof e,j=Array.isArray,N="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,I=/>/g,U=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,R=/"/g,F=/^(?:script|style|textarea|title)$/i,L=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),W=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),q=new WeakMap,B=C.createTreeWalker(C,129);function Z(e,t){if(!j(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(t):t}const G=(e,t)=>{const i=e.length-1,n=[];let o,a=2===t?"<svg>":3===t?"<math>":"",s=O;for(let t=0;t<i;t++){const i=e[t];let r,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===O?"!--"===l[1]?s=H:void 0!==l[1]?s=I:void 0!==l[2]?(F.test(l[2])&&(o=RegExp("</"+l[2],"g")),s=U):void 0!==l[3]&&(s=U):s===U?">"===l[0]?(s=o??O,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,r=l[1],s=void 0===l[3]?U:'"'===l[3]?R:V):s===R||s===V?s=U:s===H||s===I?s=O:(s=U,o=void 0);const h=s===U&&e[t+1].startsWith("/>")?" ":"";a+=s===O?i+T:c>=0?(n.push(r),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?t:h)}return[Z(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]};class J{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let o=0,a=0;const s=e.length-1,r=this.parts,[l,c]=G(e,t);if(this.el=J.createElement(l,i),B.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=B.nextNode())&&r.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(S)){const t=c[a++],i=n.getAttribute(e).split(E),s=/([.?@])?(.*)/.exec(t);r.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?te:"?"===s[1]?ie:"@"===s[1]?ne:ee}),n.removeAttribute(e)}else e.startsWith(E)&&(r.push({type:6,index:o}),n.removeAttribute(e));if(F.test(n.tagName)){const e=n.textContent.split(E),t=e.length-1;if(t>0){n.textContent=x?x.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],P()),B.nextNode(),r.push({type:2,index:++o});n.append(e[t],P())}}}else if(8===n.nodeType)if(n.data===z)r.push({type:2,index:o});else{let e=-1;for(;-1!==(e=n.data.indexOf(E,e+1));)r.push({type:7,index:o}),e+=E.length-1}o++}}static createElement(e,t){const i=C.createElement("template");return i.innerHTML=e,i}}function Y(e,t,i=e,n){if(t===W)return t;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const a=D(t)?void 0:t._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(e),o._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(t=Y(e,o._$AS(e,t.values),o,n)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??C).importNode(t,!0);B.currentNode=n;let o=B.nextNode(),a=0,s=0,r=i[0];for(;void 0!==r;){if(a===r.index){let t;2===r.type?t=new X(o,o.nextSibling,this,e):1===r.type?t=new r.ctor(o,r.name,r.strings,this,e):6===r.type&&(t=new oe(o,this,e)),this._$AV.push(t),r=i[++s]}a!==r?.index&&(o=B.nextNode(),a++)}return B.currentNode=C,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),D(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==W&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>j(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=J.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new Q(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=q.get(e.strings);return void 0===t&&q.set(e.strings,t=new J(e)),t}k(e){j(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const o of e)n===t.length?t.push(i=new X(this.O(P()),this.O(P()),this,this.options)):i=t[n],i._$AI(o),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,n){const o=this.strings;let a=!1;if(void 0===o)e=Y(this,e,t,0),a=!D(e)||e!==this._$AH&&e!==W,a&&(this._$AH=e);else{const n=e;let s,r;for(e=o[0],s=0;s<o.length-1;s++)r=Y(this,n[i+s],t,s),r===W&&(r=this._$AH[s]),a||=!D(r)||r!==this._$AH[s],r===K?e=K:e!==K&&(e+=(r??"")+o[s+1]),this._$AH[s]=r}a&&!n&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class ne extends ee{constructor(e,t,i,n,o){super(e,t,i,n,o),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??K)===W)return;const i=this._$AH,n=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==K&&(i===K||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const ae=A.litHtmlPolyfillSupport;ae?.(J,X),(A.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;class re extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let o=n._$litPart$;if(void 0===o){const e=i?.renderBefore??null;n._$litPart$=o=new X(t.insertBefore(P(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}re._$litElement$=!0,re.finalized=!0,se.litElementHydrateSupport?.({LitElement:re});const le=se.litElementPolyfillSupport;le?.({LitElement:re}),(se.litElementVersions??=[]).push("4.2.2");const ce={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},de=(e=ce,t,i)=>{const{kind:n,metadata:o}=i;let a=globalThis.litPropertyMetadata.get(o);if(void 0===a&&globalThis.litPropertyMetadata.set(o,a=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const o=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,o,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];t.call(this,i),this.requestUpdate(n,o,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};function he(e){return(t,i)=>"object"==typeof i?de(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function me(e){return he({...e,state:!0,attribute:!1})}class ue extends re{constructor(){super(...arguments),this.items=[],this.value=0,this.loop=!1,this.itemHeight=34,this.visibleCount=5,this.align="center",this.label="",this._touching=!1,this._interacting=!1,this._lastCenter=-1,this._corrections=0,this._itemEls=[],this._onScroll=()=>{this._raf||(this._raf=requestAnimationFrame(()=>{this._raf=void 0,this._paint()})),this._scheduleSettle()},this._onScrollEnd=()=>{window.clearTimeout(this._settleTimer),this._settle()},this._onUserInput=()=>{this._interacting=!0,this._scheduleSettle()},this._onTouchStart=()=>{this._touching=!0,this._interacting=!0},this._onTouchEnd=()=>{this._touching=!1,this._scheduleSettle()}}get _repeats(){return this.loop?9:1}get _viewport(){return this.renderRoot.querySelector(".viewport")}get _padding(){return(this.visibleCount-1)/2*this.itemHeight}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._settleTimer),this._raf&&cancelAnimationFrame(this._raf)}updated(e){(e.has("items")||e.has("loop"))&&(this._itemEls=Array.from(this.renderRoot.querySelectorAll(".item"))),(e.has("value")||e.has("items")||e.has("loop"))&&!this._interacting&&(this._corrections=0,this._scrollToValue(!1))}_scrollToValue(e){const t=this._viewport,i=this.items.length;if(!t||!i)return;const n=this.items.findIndex(e=>e.value===this.value);if(n<0)return;const o=(Math.floor(this._repeats/2)*i+n)*this.itemHeight;if(Math.abs(t.scrollTop-o)<1)this._paint();else{for(const e of this._itemEls)e.style.transform="";t.scrollTo({top:o,behavior:e?"smooth":"instant"}),this._lastCenter=Math.round(o/this.itemHeight),this._paint()}}_scheduleSettle(){window.clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>this._settle(),150)}_paint(){const e=this._viewport;if(!e)return;const t=this.itemHeight,i=e.scrollTop/t,n=Math.round(i),o=Math.ceil(this.visibleCount/2)+1;n!==this._lastCenter&&-1!==this._lastCenter&&this._interacting&&this.dispatchEvent(new CustomEvent("wheel-tick",{bubbles:!0,composed:!0})),this._lastCenter=n;const a=Math.max(0,n-o-2),s=Math.min(this._itemEls.length-1,n+o+2);for(let e=a;e<=s;e++){const a=this._itemEls[e],s=e-i,r=Math.abs(s);if(r>o){a.style.visibility="hidden";continue}const l=Math.max(-90,Math.min(90,21*s)),c=(Math.sin(l*Math.PI/180)*(180/Math.PI/21)-s)*t;a.style.visibility="visible",a.style.transform=`translateY(${c}px) rotateX(${-l}deg)`,a.style.opacity=String(Math.max(0,1-.3*r)),a.classList.toggle("selected",e===n)}}_settle(){if(this._touching)return;const e=this._viewport,t=this.items.length;if(!e||!t)return;if(!this._interacting){const i=this.items.findIndex(e=>e.value===this.value),n=(Math.floor(this._repeats/2)*t+i)*this.itemHeight;return void(i<0||Math.abs(e.scrollTop-n)<1?this._corrections=0:this._corrections++<3&&this._scrollToValue(!1))}const i=this.itemHeight,n=Math.round(e.scrollTop/i);if(Math.abs(e.scrollTop-n*i)>1)return void e.scrollTo({top:n*i,behavior:"smooth"});const o=this.items[(n%t+t)%t];if(this.loop){const o=Math.floor(this._repeats/2)*t+n%t;o!==n&&(e.scrollTo({top:o*i,behavior:"instant"}),this._lastCenter=o,this._paint())}this._interacting=!1,o.value!==this.value&&(this.value=o.value,this.dispatchEvent(new CustomEvent("wheel-change",{detail:{value:o.value},bubbles:!0,composed:!0})))}_onItemClick(e){const t=this._viewport;t&&(this._interacting=!0,this._scheduleSettle(),t.scrollTo({top:e*this.itemHeight,behavior:"smooth"}))}_onKeyDown(e){const t=this._viewport;if(!t)return;const i={ArrowUp:-1,ArrowDown:1,PageUp:-3,PageDown:3}[e.key];void 0!==i&&(e.preventDefault(),this._interacting=!0,this._scheduleSettle(),t.scrollBy({top:i*this.itemHeight,behavior:"smooth"}))}render(){const e=[];for(let t=0;t<this._repeats;t++)e.push(...this.items);const t=this._padding,i=this.items.findIndex(e=>e.value===this.value),n=this.items[i];return L`
      <div
        class="viewport"
        style="height:${this.itemHeight*this.visibleCount}px;--item-height:${this.itemHeight}px"
        tabindex="0"
        role="spinbutton"
        aria-label=${this.label}
        aria-valuenow=${i+1}
        aria-valuemin="1"
        aria-valuemax=${this.items.length}
        aria-valuetext=${n?.label??""}
        @scroll=${this._onScroll}
        @scrollend=${this._onScrollEnd}
        @touchstart=${this._onTouchStart}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @wheel=${this._onUserInput}
        @pointerdown=${this._onUserInput}
        @keydown=${this._onKeyDown}
      >
        <div style="height:${t}px"></div>
        ${e.map((e,t)=>L`<div class="item" @click=${()=>this._onItemClick(t)}>${e.label}</div>`)}
        <div style="height:${t}px"></div>
      </div>
    `}}ue.styles=s`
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
      padding: var(--ctp-wheel-item-padding, 0 14px);
      text-align: center;
      font-size: var(--ctp-wheel-font-size, var(--ctp-wheel-auto-font-size, 21px));
      font-weight: 400;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.01em;
      color: var(--ctp-wheel-text-color, var(--primary-text-color));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: clip;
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
  `,e([he({attribute:!1})],ue.prototype,"items",void 0),e([he({attribute:!1})],ue.prototype,"value",void 0),e([he({type:Boolean})],ue.prototype,"loop",void 0),e([he({type:Number,attribute:"item-height"})],ue.prototype,"itemHeight",void 0),e([he({type:Number,attribute:"visible-count"})],ue.prototype,"visibleCount",void 0),e([he({reflect:!0})],ue.prototype,"align",void 0),e([he()],ue.prototype,"label",void 0),customElements.get("ctp-wheel-column")||customElements.define("ctp-wheel-column",ue);const _e={done:"Done",cancel:"Cancel",unavailable:"Unavailable",no_entity:"Select a date, time or date and time entity",not_found:"Entity not found",hour:"Hour",minute:"Minute",second:"Second",period:"AM/PM",entity:"Entity",name:"Name",icon:"Icon",icon_color:"Icon color",hour_format:"Hour format",minute_step:"Minute interval",show_seconds:"Show seconds",display_mode:"Display",apply_mode:"Apply value",secondary_info:"Secondary information",haptics:"Haptic feedback",hf_auto:"Automatic (user profile)",hf_12:"12 hours (AM/PM)",hf_24:"24 hours",dm_expandable:"Expandable (tap the value)",dm_inline:"Always open",am_auto:"Automatically after scrolling",am_confirm:"With Done button",si_none:"None","si_last-changed":"Last changed","si_last-updated":"Last updated",nothing_to_edit:"This entity does not hold the selected mode",day:"Day",month:"Month",year:"Year",date:"Date",time:"Time",mode:"Mode",mode_auto:"Automatic (from the entity)",mode_date:"Date",mode_time:"Time",mode_datetime:"Date and time",icon_entity:"Icon entity",icon_tap_action:"Icon tap action","ita_more-info":"Show details",ita_toggle:"Toggle / run",ita_none:"Nothing",help_icon_entity:"Optional. The icon shows the state of this entity, e.g. an automation or an input_boolean.",help_icon_tap_action:"Toggle switches the icon entity, runs scripts and scenes and presses buttons.",help_mode:"What to pick. Automatic shows everything the entity holds.",toggle_aria:"Toggle {name}",more_info_aria:"Show details of {name}",sec_picker:"Picker",sec_display:"Appearance",sec_icon:"Icon"},pe={en:_e,de:{done:"Fertig",cancel:"Abbrechen",unavailable:"Nicht verfügbar",no_entity:"Wähle eine Datums-, Zeit- oder Datum-und-Zeit-Entität",not_found:"Entität nicht gefunden",hour:"Stunde",minute:"Minute",second:"Sekunde",period:"AM/PM",entity:"Entität",name:"Name",icon:"Symbol",icon_color:"Symbolfarbe",hour_format:"Stundenformat",minute_step:"Minutenschritte",show_seconds:"Sekunden anzeigen",display_mode:"Darstellung",apply_mode:"Wert übernehmen",secondary_info:"Zusatzinformation",haptics:"Haptisches Feedback",hf_auto:"Automatisch (Benutzerprofil)",hf_12:"12 Stunden (AM/PM)",hf_24:"24 Stunden",dm_expandable:"Ausklappbar (Wert antippen)",dm_inline:"Immer geöffnet",am_auto:"Automatisch nach dem Scrollen",am_confirm:"Mit Fertig-Button",si_none:"Keine","si_last-changed":"Zuletzt geändert","si_last-updated":"Zuletzt aktualisiert",nothing_to_edit:"Diese Entität enthält den gewählten Modus nicht",day:"Tag",month:"Monat",year:"Jahr",date:"Datum",time:"Uhrzeit",mode:"Modus",mode_auto:"Automatisch (aus der Entität)",mode_date:"Datum",mode_time:"Uhrzeit",mode_datetime:"Datum und Uhrzeit",icon_entity:"Symbol-Entität",icon_tap_action:"Aktion beim Tippen auf das Symbol","ita_more-info":"Details anzeigen",ita_toggle:"Umschalten / ausführen",ita_none:"Nichts",help_icon_entity:"Optional. Das Symbol zeigt den Zustand dieser Entität, z. B. einer Automation oder eines input_boolean.",help_icon_tap_action:"Umschalten schaltet die Symbol-Entität, führt Skripte und Szenen aus und drückt Buttons.",help_mode:"Was ausgewählt wird. Automatisch zeigt alles, was die Entität enthält.",toggle_aria:"{name} umschalten",more_info_aria:"Details zu {name} anzeigen",sec_picker:"Auswahl",sec_display:"Aussehen",sec_icon:"Symbol"},fr:{done:"OK",cancel:"Annuler",unavailable:"Indisponible",no_entity:"Sélectionnez une entité de date, d'heure ou de date et heure",not_found:"Entité introuvable",hour:"Heure",minute:"Minute",second:"Seconde",period:"AM/PM",entity:"Entité",name:"Nom",icon:"Icône",icon_color:"Couleur de l'icône",hour_format:"Format de l'heure",minute_step:"Intervalle des minutes",show_seconds:"Afficher les secondes",display_mode:"Affichage",apply_mode:"Appliquer la valeur",secondary_info:"Information secondaire",haptics:"Retour haptique",hf_auto:"Automatique (profil utilisateur)",hf_12:"12 heures (AM/PM)",hf_24:"24 heures",dm_expandable:"Dépliable (toucher la valeur)",dm_inline:"Toujours ouvert",am_auto:"Automatiquement après le défilement",am_confirm:"Avec bouton OK",si_none:"Aucune","si_last-changed":"Dernière modification","si_last-updated":"Dernière mise à jour",nothing_to_edit:"Cette entité ne contient pas le mode choisi",day:"Jour",month:"Mois",year:"Année",date:"Date",time:"Heure",mode:"Mode",mode_auto:"Automatique (selon l'entité)",mode_date:"Date",mode_time:"Heure",mode_datetime:"Date et heure",icon_entity:"Entité de l'icône",icon_tap_action:"Action au toucher de l'icône","ita_more-info":"Afficher les détails",ita_toggle:"Basculer / exécuter",ita_none:"Rien",help_icon_entity:"Facultatif. L'icône affiche l'état de cette entité, par ex. une automatisation ou un input_boolean.",help_icon_tap_action:"Basculer commute l'entité de l'icône, exécute les scripts et scènes et appuie sur les boutons.",help_mode:"Ce qui est sélectionné. Automatique affiche tout ce que contient l'entité.",toggle_aria:"Basculer {name}",more_info_aria:"Afficher les détails de {name}",sec_picker:"Sélecteur",sec_display:"Apparence",sec_icon:"Icône"},es:{done:"OK",cancel:"Cancelar",unavailable:"No disponible",no_entity:"Selecciona una entidad de fecha, hora o fecha y hora",not_found:"Entidad no encontrada",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidad",name:"Nombre",icon:"Icono",icon_color:"Color del icono",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Visualización",apply_mode:"Aplicar valor",secondary_info:"Información secundaria",haptics:"Respuesta háptica",hf_auto:"Automático (perfil de usuario)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Desplegable (tocar el valor)",dm_inline:"Siempre abierto",am_auto:"Automáticamente al desplazar",am_confirm:"Con botón OK",si_none:"Ninguna","si_last-changed":"Último cambio","si_last-updated":"Última actualización",nothing_to_edit:"Esta entidad no contiene el modo seleccionado",day:"Día",month:"Mes",year:"Año",date:"Fecha",time:"Hora",mode:"Modo",mode_auto:"Automático (según la entidad)",mode_date:"Fecha",mode_time:"Hora",mode_datetime:"Fecha y hora",icon_entity:"Entidad del icono",icon_tap_action:"Acción al tocar el icono","ita_more-info":"Mostrar detalles",ita_toggle:"Alternar / ejecutar",ita_none:"Nada",help_icon_entity:"Opcional. El icono muestra el estado de esta entidad, p. ej. una automatización o un input_boolean.",help_icon_tap_action:"Alternar conmuta la entidad del icono, ejecuta scripts y escenas y pulsa botones.",help_mode:"Qué se selecciona. Automático muestra todo lo que contiene la entidad.",toggle_aria:"Alternar {name}",more_info_aria:"Mostrar detalles de {name}",sec_picker:"Selector",sec_display:"Apariencia",sec_icon:"Icono"},it:{done:"Fine",cancel:"Annulla",unavailable:"Non disponibile",no_entity:"Seleziona un'entità di data, ora o data e ora",not_found:"Entità non trovata",hour:"Ora",minute:"Minuto",second:"Secondo",period:"AM/PM",entity:"Entità",name:"Nome",icon:"Icona",icon_color:"Colore dell'icona",hour_format:"Formato ora",minute_step:"Intervallo minuti",show_seconds:"Mostra secondi",display_mode:"Visualizzazione",apply_mode:"Applica valore",secondary_info:"Informazione secondaria",haptics:"Feedback aptico",hf_auto:"Automatico (profilo utente)",hf_12:"12 ore (AM/PM)",hf_24:"24 ore",dm_expandable:"Espandibile (tocca il valore)",dm_inline:"Sempre aperto",am_auto:"Automaticamente dopo lo scorrimento",am_confirm:"Con pulsante Fine",si_none:"Nessuna","si_last-changed":"Ultima modifica","si_last-updated":"Ultimo aggiornamento",nothing_to_edit:"Questa entità non contiene la modalità selezionata",day:"Giorno",month:"Mese",year:"Anno",date:"Data",time:"Ora",mode:"Modalità",mode_auto:"Automatica (dall'entità)",mode_date:"Data",mode_time:"Ora",mode_datetime:"Data e ora",icon_entity:"Entità dell'icona",icon_tap_action:"Azione al tocco dell'icona","ita_more-info":"Mostra dettagli",ita_toggle:"Attiva/disattiva / esegui",ita_none:"Nessuna",help_icon_entity:"Facoltativo. L'icona mostra lo stato di questa entità, ad es. un'automazione o un input_boolean.",help_icon_tap_action:"Attiva/disattiva commuta l'entità dell'icona, esegue script e scene e preme i pulsanti.",help_mode:"Cosa selezionare. Automatica mostra tutto ciò che contiene l'entità.",toggle_aria:"Attiva/disattiva {name}",more_info_aria:"Mostra dettagli di {name}",sec_picker:"Selettore",sec_display:"Aspetto",sec_icon:"Icona"},nl:{done:"Gereed",cancel:"Annuleer",unavailable:"Niet beschikbaar",no_entity:"Kies een datum-, tijd- of datum-en-tijd-entiteit",not_found:"Entiteit niet gevonden",hour:"Uur",minute:"Minuut",second:"Seconde",period:"AM/PM",entity:"Entiteit",name:"Naam",icon:"Pictogram",icon_color:"Pictogramkleur",hour_format:"Uurnotatie",minute_step:"Minuteninterval",show_seconds:"Seconden tonen",display_mode:"Weergave",apply_mode:"Waarde toepassen",secondary_info:"Aanvullende informatie",haptics:"Haptische feedback",hf_auto:"Automatisch (gebruikersprofiel)",hf_12:"12 uur (AM/PM)",hf_24:"24 uur",dm_expandable:"Uitklapbaar (tik op de waarde)",dm_inline:"Altijd open",am_auto:"Automatisch na het scrollen",am_confirm:"Met Gereed-knop",si_none:"Geen","si_last-changed":"Laatst gewijzigd","si_last-updated":"Laatst bijgewerkt",nothing_to_edit:"Deze entiteit bevat de gekozen modus niet",day:"Dag",month:"Maand",year:"Jaar",date:"Datum",time:"Tijd",mode:"Modus",mode_auto:"Automatisch (uit de entiteit)",mode_date:"Datum",mode_time:"Tijd",mode_datetime:"Datum en tijd",icon_entity:"Pictogram-entiteit",icon_tap_action:"Actie bij tikken op pictogram","ita_more-info":"Details tonen",ita_toggle:"Schakelen / uitvoeren",ita_none:"Niets",help_icon_entity:"Optioneel. Het pictogram toont de status van deze entiteit, bijv. een automatisering of een input_boolean.",help_icon_tap_action:"Schakelen schakelt de pictogram-entiteit, voert scripts en scènes uit en drukt knoppen in.",help_mode:"Wat er gekozen wordt. Automatisch toont alles wat de entiteit bevat.",toggle_aria:"{name} schakelen",more_info_aria:"Details van {name} tonen",sec_picker:"Kiezer",sec_display:"Uiterlijk",sec_icon:"Pictogram"},pt:{done:"OK",cancel:"Cancelar",unavailable:"Indisponível",no_entity:"Selecione uma entidade de data, hora ou data e hora",not_found:"Entidade não encontrada",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidade",name:"Nome",icon:"Ícone",icon_color:"Cor do ícone",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Exibição",apply_mode:"Aplicar valor",secondary_info:"Informação secundária",haptics:"Feedback háptico",hf_auto:"Automático (perfil do usuário)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Expansível (toque no valor)",dm_inline:"Sempre aberto",am_auto:"Automaticamente após rolar",am_confirm:"Com botão OK",si_none:"Nenhuma","si_last-changed":"Última alteração","si_last-updated":"Última atualização",nothing_to_edit:"Esta entidade não contém o modo selecionado",day:"Dia",month:"Mês",year:"Ano",date:"Data",time:"Hora",mode:"Modo",mode_auto:"Automático (da entidade)",mode_date:"Data",mode_time:"Hora",mode_datetime:"Data e hora",icon_entity:"Entidade do ícone",icon_tap_action:"Ação ao tocar no ícone","ita_more-info":"Mostrar detalhes",ita_toggle:"Alternar / executar",ita_none:"Nada",help_icon_entity:"Opcional. O ícone mostra o estado desta entidade, por ex. uma automação ou um input_boolean.",help_icon_tap_action:"Alternar liga/desliga a entidade do ícone, executa scripts e cenas e pressiona botões.",help_mode:"O que é selecionado. Automático mostra tudo o que a entidade contém.",toggle_aria:"Alternar {name}",more_info_aria:"Mostrar detalhes de {name}",sec_picker:"Seletor",sec_display:"Aparência",sec_icon:"Ícone"},pl:{done:"Gotowe",cancel:"Anuluj",unavailable:"Niedostępne",no_entity:"Wybierz encję daty, godziny lub daty i godziny",not_found:"Nie znaleziono encji",hour:"Godzina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Encja",name:"Nazwa",icon:"Ikona",icon_color:"Kolor ikony",hour_format:"Format godziny",minute_step:"Krok minut",show_seconds:"Pokaż sekundy",display_mode:"Wyświetlanie",apply_mode:"Zastosuj wartość",secondary_info:"Informacja dodatkowa",haptics:"Wibracje",hf_auto:"Automatycznie (profil użytkownika)",hf_12:"12 godzin (AM/PM)",hf_24:"24 godziny",dm_expandable:"Rozwijane (dotknij wartości)",dm_inline:"Zawsze otwarte",am_auto:"Automatycznie po przewinięciu",am_confirm:"Z przyciskiem Gotowe",si_none:"Brak","si_last-changed":"Ostatnia zmiana","si_last-updated":"Ostatnia aktualizacja",nothing_to_edit:"Ta encja nie zawiera wybranego trybu",day:"Dzień",month:"Miesiąc",year:"Rok",date:"Data",time:"Godzina",mode:"Tryb",mode_auto:"Automatycznie (z encji)",mode_date:"Data",mode_time:"Godzina",mode_datetime:"Data i godzina",icon_entity:"Encja ikony",icon_tap_action:"Akcja po dotknięciu ikony","ita_more-info":"Pokaż szczegóły",ita_toggle:"Przełącz / uruchom",ita_none:"Nic",help_icon_entity:"Opcjonalnie. Ikona pokazuje stan tej encji, np. automatyzacji lub input_boolean.",help_icon_tap_action:"Przełącz przełącza encję ikony, uruchamia skrypty i sceny oraz naciska przyciski.",help_mode:"Co wybierać. Automatycznie pokazuje wszystko, co zawiera encja.",toggle_aria:"Przełącz {name}",more_info_aria:"Pokaż szczegóły: {name}",sec_picker:"Wybór",sec_display:"Wygląd",sec_icon:"Ikona"},sv:{done:"Klar",cancel:"Avbryt",unavailable:"Inte tillgänglig",no_entity:"Välj en datum-, tids- eller datum-och-tid-entitet",not_found:"Entiteten hittades inte",hour:"Timme",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Namn",icon:"Ikon",icon_color:"Ikonfärg",hour_format:"Timformat",minute_step:"Minutintervall",show_seconds:"Visa sekunder",display_mode:"Visning",apply_mode:"Tillämpa värde",secondary_info:"Sekundär information",haptics:"Haptisk återkoppling",hf_auto:"Automatiskt (användarprofil)",hf_12:"12 timmar (AM/PM)",hf_24:"24 timmar",dm_expandable:"Expanderbar (tryck på värdet)",dm_inline:"Alltid öppen",am_auto:"Automatiskt efter scrollning",am_confirm:"Med Klar-knapp",si_none:"Ingen","si_last-changed":"Senast ändrad","si_last-updated":"Senast uppdaterad",nothing_to_edit:"Denna entitet innehåller inte det valda läget",day:"Dag",month:"Månad",year:"År",date:"Datum",time:"Tid",mode:"Läge",mode_auto:"Automatiskt (från entiteten)",mode_date:"Datum",mode_time:"Tid",mode_datetime:"Datum och tid",icon_entity:"Ikonentitet",icon_tap_action:"Åtgärd vid tryck på ikonen","ita_more-info":"Visa detaljer",ita_toggle:"Växla / kör",ita_none:"Ingenting",help_icon_entity:"Valfritt. Ikonen visar tillståndet för denna entitet, t.ex. en automation eller en input_boolean.",help_icon_tap_action:"Växla slår av/på ikonentiteten, kör skript och scener och trycker på knappar.",help_mode:"Vad som väljs. Automatiskt visar allt som entiteten innehåller.",toggle_aria:"Växla {name}",more_info_aria:"Visa detaljer för {name}",sec_picker:"Väljare",sec_display:"Utseende",sec_icon:"Ikon"},da:{done:"Færdig",cancel:"Annuller",unavailable:"Ikke tilgængelig",no_entity:"Vælg en dato-, tids- eller dato-og-tid-enhed",not_found:"Enheden blev ikke fundet",hour:"Time",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Enhed",name:"Navn",icon:"Ikon",icon_color:"Ikonfarve",hour_format:"Timeformat",minute_step:"Minutinterval",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Anvend værdi",secondary_info:"Sekundær information",haptics:"Haptisk feedback",hf_auto:"Automatisk (brugerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Udfoldelig (tryk på værdien)",dm_inline:"Altid åben",am_auto:"Automatisk efter rulning",am_confirm:"Med Færdig-knap",si_none:"Ingen","si_last-changed":"Senest ændret","si_last-updated":"Senest opdateret",nothing_to_edit:"Denne enhed indeholder ikke den valgte tilstand",day:"Dag",month:"Måned",year:"År",date:"Dato",time:"Tid",mode:"Tilstand",mode_auto:"Automatisk (fra enheden)",mode_date:"Dato",mode_time:"Tid",mode_datetime:"Dato og tid",icon_entity:"Ikonenhed",icon_tap_action:"Handling ved tryk på ikonet","ita_more-info":"Vis detaljer",ita_toggle:"Skift / kør",ita_none:"Intet",help_icon_entity:"Valgfrit. Ikonet viser tilstanden for denne enhed, f.eks. en automatisering eller en input_boolean.",help_icon_tap_action:"Skift tænder/slukker ikonenheden, kører scripts og scener og trykker på knapper.",help_mode:"Hvad der vælges. Automatisk viser alt, hvad enheden indeholder.",toggle_aria:"Skift {name}",more_info_aria:"Vis detaljer for {name}",sec_picker:"Vælger",sec_display:"Udseende",sec_icon:"Ikon"},nb:{done:"Ferdig",cancel:"Avbryt",unavailable:"Utilgjengelig",no_entity:"Velg en dato-, tids- eller dato-og-tid-entitet",not_found:"Fant ikke entiteten",hour:"Time",minute:"Minutt",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Navn",icon:"Ikon",icon_color:"Ikonfarge",hour_format:"Timeformat",minute_step:"Minuttintervall",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Bruk verdi",secondary_info:"Sekundær informasjon",haptics:"Haptisk tilbakemelding",hf_auto:"Automatisk (brukerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Utvidbar (trykk på verdien)",dm_inline:"Alltid åpen",am_auto:"Automatisk etter rulling",am_confirm:"Med Ferdig-knapp",si_none:"Ingen","si_last-changed":"Sist endret","si_last-updated":"Sist oppdatert",nothing_to_edit:"Denne entiteten inneholder ikke valgt modus",day:"Dag",month:"Måned",year:"År",date:"Dato",time:"Tid",mode:"Modus",mode_auto:"Automatisk (fra entiteten)",mode_date:"Dato",mode_time:"Tid",mode_datetime:"Dato og tid",icon_entity:"Ikonentitet",icon_tap_action:"Handling ved trykk på ikonet","ita_more-info":"Vis detaljer",ita_toggle:"Veksle / kjør",ita_none:"Ingenting",help_icon_entity:"Valgfritt. Ikonet viser tilstanden til denne entiteten, f.eks. en automasjon eller en input_boolean.",help_icon_tap_action:"Veksle slår ikonentiteten av/på, kjører skript og scener og trykker på knapper.",help_mode:"Hva som velges. Automatisk viser alt entiteten inneholder.",toggle_aria:"Veksle {name}",more_info_aria:"Vis detaljer for {name}",sec_picker:"Velger",sec_display:"Utseende",sec_icon:"Ikon"},fi:{done:"Valmis",cancel:"Kumoa",unavailable:"Ei saatavilla",no_entity:"Valitse päivämäärä-, aika- tai päivämäärä ja aika -entiteetti",not_found:"Entiteettiä ei löytynyt",hour:"Tunti",minute:"Minuutti",second:"Sekunti",period:"AM/PM",entity:"Entiteetti",name:"Nimi",icon:"Kuvake",icon_color:"Kuvakkeen väri",hour_format:"Tuntimuoto",minute_step:"Minuuttiväli",show_seconds:"Näytä sekunnit",display_mode:"Näkymä",apply_mode:"Arvon käyttöönotto",secondary_info:"Lisätieto",haptics:"Haptinen palaute",hf_auto:"Automaattinen (käyttäjäprofiili)",hf_12:"12 tuntia (AM/PM)",hf_24:"24 tuntia",dm_expandable:"Laajennettava (napauta arvoa)",dm_inline:"Aina auki",am_auto:"Automaattisesti vierityksen jälkeen",am_confirm:"Valmis-painikkeella",si_none:"Ei mitään","si_last-changed":"Viimeksi muutettu","si_last-updated":"Viimeksi päivitetty",nothing_to_edit:"Tämä entiteetti ei sisällä valittua tilaa",day:"Päivä",month:"Kuukausi",year:"Vuosi",date:"Päivämäärä",time:"Aika",mode:"Tila",mode_auto:"Automaattinen (entiteetin mukaan)",mode_date:"Päivämäärä",mode_time:"Aika",mode_datetime:"Päivämäärä ja aika",icon_entity:"Kuvakkeen entiteetti",icon_tap_action:"Toiminto kuvaketta napautettaessa","ita_more-info":"Näytä tiedot",ita_toggle:"Vaihda / suorita",ita_none:"Ei mitään",help_icon_entity:"Valinnainen. Kuvake näyttää tämän entiteetin tilan, esim. automaation tai input_booleanin.",help_icon_tap_action:"Vaihda kytkee kuvakkeen entiteetin, suorittaa skriptit ja tilanteet ja painaa painikkeita.",help_mode:"Mitä valitaan. Automaattinen näyttää kaiken, mitä entiteetti sisältää.",toggle_aria:"Vaihda {name}",more_info_aria:"Näytä tiedot: {name}",sec_picker:"Valitsin",sec_display:"Ulkoasu",sec_icon:"Kuvake"},cs:{done:"Hotovo",cancel:"Zrušit",unavailable:"Nedostupné",no_entity:"Vyberte entitu data, času nebo data a času",not_found:"Entita nenalezena",hour:"Hodina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Entita",name:"Název",icon:"Ikona",icon_color:"Barva ikony",hour_format:"Formát hodin",minute_step:"Krok minut",show_seconds:"Zobrazit sekundy",display_mode:"Zobrazení",apply_mode:"Použití hodnoty",secondary_info:"Doplňující informace",haptics:"Haptická odezva",hf_auto:"Automaticky (uživatelský profil)",hf_12:"12 hodin (AM/PM)",hf_24:"24 hodin",dm_expandable:"Rozbalovací (klepněte na hodnotu)",dm_inline:"Vždy otevřené",am_auto:"Automaticky po posunutí",am_confirm:"S tlačítkem Hotovo",si_none:"Žádné","si_last-changed":"Naposledy změněno","si_last-updated":"Naposledy aktualizováno",nothing_to_edit:"Tato entita neobsahuje zvolený režim",day:"Den",month:"Měsíc",year:"Rok",date:"Datum",time:"Čas",mode:"Režim",mode_auto:"Automaticky (podle entity)",mode_date:"Datum",mode_time:"Čas",mode_datetime:"Datum a čas",icon_entity:"Entita ikony",icon_tap_action:"Akce po klepnutí na ikonu","ita_more-info":"Zobrazit podrobnosti",ita_toggle:"Přepnout / spustit",ita_none:"Nic",help_icon_entity:"Volitelné. Ikona zobrazuje stav této entity, např. automatizace nebo input_boolean.",help_icon_tap_action:"Přepnout přepíná entitu ikony, spouští skripty a scény a stiskne tlačítka.",help_mode:"Co se vybírá. Automaticky zobrazí vše, co entita obsahuje.",toggle_aria:"Přepnout {name}",more_info_aria:"Zobrazit podrobnosti: {name}",sec_picker:"Výběr",sec_display:"Vzhled",sec_icon:"Ikona"},ru:{done:"Готово",cancel:"Отменить",unavailable:"Недоступно",no_entity:"Выберите объект даты, времени или даты и времени",not_found:"Объект не найден",hour:"Час",minute:"Минута",second:"Секунда",period:"AM/PM",entity:"Объект",name:"Название",icon:"Значок",icon_color:"Цвет значка",hour_format:"Формат часов",minute_step:"Шаг минут",show_seconds:"Показывать секунды",display_mode:"Отображение",apply_mode:"Применение значения",secondary_info:"Дополнительная информация",haptics:"Тактильный отклик",hf_auto:"Автоматически (профиль пользователя)",hf_12:"12 часов (AM/PM)",hf_24:"24 часа",dm_expandable:"Раскрывающийся (нажмите на значение)",dm_inline:"Всегда открыт",am_auto:"Автоматически после прокрутки",am_confirm:"С кнопкой «Готово»",si_none:"Нет","si_last-changed":"Последнее изменение","si_last-updated":"Последнее обновление",nothing_to_edit:"Этот объект не содержит выбранный режим",day:"День",month:"Месяц",year:"Год",date:"Дата",time:"Время",mode:"Режим",mode_auto:"Автоматически (по объекту)",mode_date:"Дата",mode_time:"Время",mode_datetime:"Дата и время",icon_entity:"Объект значка",icon_tap_action:"Действие при нажатии на значок","ita_more-info":"Показать подробности",ita_toggle:"Переключить / запустить",ita_none:"Ничего",help_icon_entity:"Необязательно. Значок показывает состояние этого объекта, например автоматизации или input_boolean.",help_icon_tap_action:"«Переключить» переключает объект значка, запускает скрипты и сцены и нажимает кнопки.",help_mode:"Что выбирается. «Автоматически» показывает всё, что содержит объект.",toggle_aria:"Переключить {name}",more_info_aria:"Подробности: {name}",sec_picker:"Выбор",sec_display:"Внешний вид",sec_icon:"Значок"},uk:{done:"Готово",cancel:"Скасувати",unavailable:"Недоступно",no_entity:"Виберіть сутність дати, часу або дати й часу",not_found:"Сутність не знайдено",hour:"Година",minute:"Хвилина",second:"Секунда",period:"AM/PM",entity:"Сутність",name:"Назва",icon:"Іконка",icon_color:"Колір іконки",hour_format:"Формат годин",minute_step:"Крок хвилин",show_seconds:"Показувати секунди",display_mode:"Відображення",apply_mode:"Застосування значення",secondary_info:"Додаткова інформація",haptics:"Тактильний відгук",hf_auto:"Автоматично (профіль користувача)",hf_12:"12 годин (AM/PM)",hf_24:"24 години",dm_expandable:"Розгортається (торкніться значення)",dm_inline:"Завжди відкрито",am_auto:"Автоматично після прокручування",am_confirm:"З кнопкою «Готово»",si_none:"Немає","si_last-changed":"Остання зміна","si_last-updated":"Останнє оновлення",nothing_to_edit:"Ця сутність не містить вибраного режиму",day:"День",month:"Місяць",year:"Рік",date:"Дата",time:"Час",mode:"Режим",mode_auto:"Автоматично (за сутністю)",mode_date:"Дата",mode_time:"Час",mode_datetime:"Дата й час",icon_entity:"Сутність іконки",icon_tap_action:"Дія при натисканні на іконку","ita_more-info":"Показати подробиці",ita_toggle:"Перемкнути / запустити",ita_none:"Нічого",help_icon_entity:"Необов'язково. Іконка показує стан цієї сутності, наприклад автоматизації або input_boolean.",help_icon_tap_action:"«Перемкнути» перемикає сутність іконки, запускає скрипти й сцени та натискає кнопки.",help_mode:"Що вибирається. «Автоматично» показує все, що містить сутність.",toggle_aria:"Перемкнути {name}",more_info_aria:"Подробиці: {name}",sec_picker:"Вибір",sec_display:"Вигляд",sec_icon:"Іконка"},ja:{done:"完了",cancel:"キャンセル",unavailable:"利用不可",no_entity:"日付、時刻、または日時のエンティティを選択してください",not_found:"エンティティが見つかりません",hour:"時",minute:"分",second:"秒",period:"午前/午後",entity:"エンティティ",name:"名前",icon:"アイコン",icon_color:"アイコンの色",hour_format:"時刻の形式",minute_step:"分の間隔",show_seconds:"秒を表示",display_mode:"表示",apply_mode:"値の適用",secondary_info:"補足情報",haptics:"触覚フィードバック",hf_auto:"自動(ユーザープロフィール)",hf_12:"12時間制(午前/午後)",hf_24:"24時間制",dm_expandable:"展開式(値をタップ)",dm_inline:"常に表示",am_auto:"スクロール後に自動",am_confirm:"完了ボタンで確定",si_none:"なし","si_last-changed":"最終変更","si_last-updated":"最終更新",nothing_to_edit:"このエンティティには選択したモードがありません",day:"日",month:"月",year:"年",date:"日付",time:"時刻",mode:"モード",mode_auto:"自動(エンティティに合わせる)",mode_date:"日付",mode_time:"時刻",mode_datetime:"日付と時刻",icon_entity:"アイコンのエンティティ",icon_tap_action:"アイコンをタップしたときの動作","ita_more-info":"詳細を表示",ita_toggle:"切り替え / 実行",ita_none:"なし",help_icon_entity:"任意。アイコンにこのエンティティ(オートメーションや input_boolean など)の状態を表示します。",help_icon_tap_action:"切り替えはアイコンのエンティティをオン/オフし、スクリプトとシーンを実行し、ボタンを押します。",help_mode:"選択する内容。自動ではエンティティが持つすべてを表示します。",toggle_aria:"{name}を切り替え",more_info_aria:"{name}の詳細を表示",sec_picker:"ピッカー",sec_display:"外観",sec_icon:"アイコン"},"zh-Hans":{done:"完成",cancel:"取消",unavailable:"不可用",no_entity:"请选择日期、时间或日期时间实体",not_found:"未找到实体",hour:"时",minute:"分",second:"秒",period:"上午/下午",entity:"实体",name:"名称",icon:"图标",icon_color:"图标颜色",hour_format:"小时制",minute_step:"分钟间隔",show_seconds:"显示秒",display_mode:"显示方式",apply_mode:"应用值",secondary_info:"附加信息",haptics:"触感反馈",hf_auto:"自动(用户配置)",hf_12:"12 小时制(上午/下午)",hf_24:"24 小时制",dm_expandable:"可展开(点击数值)",dm_inline:"始终展开",am_auto:"滚动后自动应用",am_confirm:"使用完成按钮",si_none:"无","si_last-changed":"最后更改","si_last-updated":"最后更新",nothing_to_edit:"此实体不包含所选模式",day:"日",month:"月",year:"年",date:"日期",time:"时间",mode:"模式",mode_auto:"自动(按实体)",mode_date:"日期",mode_time:"时间",mode_datetime:"日期和时间",icon_entity:"图标实体",icon_tap_action:"点击图标时的操作","ita_more-info":"显示详情",ita_toggle:"切换 / 运行",ita_none:"无",help_icon_entity:"可选。图标显示此实体的状态,例如自动化或 input_boolean。",help_icon_tap_action:"切换会开关图标实体,运行脚本和场景,并按下按钮。",help_mode:"要选择的内容。自动会显示实体包含的全部内容。",toggle_aria:"切换{name}",more_info_aria:"显示{name}的详情",sec_picker:"选择器",sec_display:"外观",sec_icon:"图标"},"zh-Hant":{done:"完成",cancel:"取消",unavailable:"無法使用",no_entity:"請選擇日期、時間或日期時間實體",not_found:"找不到實體",hour:"時",minute:"分",second:"秒",period:"上午/下午",entity:"實體",name:"名稱",icon:"圖示",icon_color:"圖示顏色",hour_format:"小時制",minute_step:"分鐘間隔",show_seconds:"顯示秒",display_mode:"顯示方式",apply_mode:"套用數值",secondary_info:"附加資訊",haptics:"觸覺回饋",hf_auto:"自動(使用者設定)",hf_12:"12 小時制(上午/下午)",hf_24:"24 小時制",dm_expandable:"可展開(點擊數值)",dm_inline:"始終展開",am_auto:"捲動後自動套用",am_confirm:"使用完成按鈕",si_none:"無","si_last-changed":"最後變更","si_last-updated":"最後更新",nothing_to_edit:"此實體不包含所選模式",day:"日",month:"月",year:"年",date:"日期",time:"時間",mode:"模式",mode_auto:"自動(依實體)",mode_date:"日期",mode_time:"時間",mode_datetime:"日期和時間",icon_entity:"圖示實體",icon_tap_action:"點擊圖示時的動作","ita_more-info":"顯示詳細資訊",ita_toggle:"切換 / 執行",ita_none:"無",help_icon_entity:"選填。圖示會顯示此實體的狀態,例如自動化或 input_boolean。",help_icon_tap_action:"切換會開關圖示實體,執行腳本和場景,並按下按鈕。",help_mode:"要選擇的內容。自動會顯示實體包含的全部內容。",toggle_aria:"切換{name}",more_info_aria:"顯示{name}的詳細資訊",sec_picker:"選擇器",sec_display:"外觀",sec_icon:"圖示"}},fe=["input_datetime","time","date","datetime"],ge=["automation","button","cover","fan","humidifier","input_boolean","input_button","light","media_player","scene","script","siren","switch","valve"],ye=["unavailable","unknown"],ve=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function be(e){return e.split(".")[0]}function we(e){return!e||!e.state||ye.includes(e.state)}function ke(e){switch(be(e.entity_id)){case"date":return["date"];case"time":return["time"];case"datetime":return["date","time"];default:{const t=[];return e.attributes.has_date&&t.push("date"),e.attributes.has_time&&t.push("time"),t}}}function Ae(e,t){const i=ke(e);return t&&"auto"!==t&&"datetime"!==t&&i.includes(t)?[t]:i}const $e=e=>String(e).padStart(2,"0");function xe(e,t){if(!e||we(e))return null;const{state:i,attributes:n}=e,o=be(e.entity_id);if("datetime"===o){const e=new Date(i);if(isNaN(e.getTime()))return null;const n=function(e,t){const i=new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(e),n=e=>Number(i.find(t=>t.type===e)?.value??0);return{y:n("year"),mo:n("month"),d:n("day"),h:n("hour")%24,m:n("minute"),s:n("second")}}(e,function(e){return e?.config?.time_zone||void 0}(t));return{date:{y:n.y,mo:n.mo,d:n.d},time:{h:n.h,m:n.m,s:n.s}}}let a=null,s=null;if(void 0!==n.year&&void 0!==n.month&&void 0!==n.day)a={y:Number(n.year),mo:Number(n.month),d:Number(n.day)};else{const e=i.match(/^(\d{4})-(\d{2})-(\d{2})/);e&&(a={y:Number(e[1]),mo:Number(e[2]),d:Number(e[3])})}if(void 0!==n.hour&&void 0!==n.minute)s={h:Number(n.hour),m:Number(n.minute),s:Number(n.second??0)};else{const e=i.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);e&&(s={h:Number(e[1]),m:Number(e[2]),s:Number(e[3]??0)})}return"date"===o&&(s=null),"time"===o&&(a=null),a||s?{date:a,time:s}:null}function Me(e){return`${e.y}-${$e(e.mo)}-${$e(e.d)}`}function Se(e){return`${$e(e.h)}:${$e(e.m)}:${$e(e.s)}`}function Ee(e,t){return!!e&&!!t&&e.y===t.y&&e.mo===t.mo&&e.d===t.d}function ze(e,t,i=!0){return!(!e||!t||e.h!==t.h||e.m!==t.m||i&&e.s!==t.s)}function Te(e,t){return new Date(e,t,0).getDate()}function Ce(e,t,i){const n=Math.round(e/t)*t;return n>=i?i-t:n}function Pe(e){return e?.locale?.language||e?.language||"undefined"!=typeof document&&document.documentElement.lang||navigator.language||"en"}function De(e,t){return e.charAt(0).toLocaleUpperCase(Pe(t))+e.slice(1)}function je(e,t,i={}){const n=function(e){if(pe[e])return e;const t=e.toLowerCase();if("zh-cn"===t||"zh-sg"===t||"zh"===t||"zh-hans"===t)return"zh-Hans";if("zh-tw"===t||"zh-hk"===t||"zh-mo"===t||"zh-hant"===t)return"zh-Hant";if("no"===t||"nn"===t)return"nb";const i=t.split("-")[0];return"zh"!==i&&pe[i]?i:void 0}(Pe(e));return(n&&pe[n][t]||_e[t]||t).replace(/\{(\w+)\}/g,(e,t)=>i[t]??"")}const Ne={mode:"help_mode",icon_entity:"help_icon_entity",icon_tap_action:"help_icon_tap_action"};function Oe(e,t){const i=t?e?.states[t]:void 0;return i?ke(i):["date","time"]}const He={mode:"auto",hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0},Ie=["hour_format","minute_step","show_seconds"],Ue="cupertino-date-time-picker-card-editor";class Ve extends re{constructor(){super(...arguments),this._ready=!!customElements.get("ha-form")}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),this._ready||async function(){if(customElements.get("ha-form"))return;const e=await(window.loadCardHelpers?.()),t=e?.createCardElement?.({type:"entities",entities:[]});await(t?.constructor?.getConfigElement?.())}().then(()=>customElements.whenDefined("ha-form")).then(()=>this._ready=!0)}_valueChanged(e){e.stopPropagation();const t=function(e,t){const i={...t};for(const e of Object.keys(i))""!==i[e]&&void 0!==i[e]&&null!==i[e]||delete i[e];(Oe(e,i.entity).length<2||"datetime"===i.mode)&&delete i.mode;const n=i.entity?e?.states[i.entity]:void 0;if(n&&!Ae(n,i.mode).includes("time"))for(const e of Ie)delete i[e];for(const[e,t]of Object.entries(He))i[e]===t&&delete i[e];return i}(this.hass,{...this._config,...e.detail.value});this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config||!this._ready)return K;const e=function(e,t){const i=t=>je(e,t),n=(e,t,n)=>({name:e,selector:{select:{mode:"dropdown",options:n.map(e=>({value:e,label:i(`${t}_${e}`)}))}}}),o=Oe(e,t.entity),a=t.entity?e?.states[t.entity]:void 0,s=(a?Ae(a,t.mode):o).includes("time"),r=[];return o.length>1&&r.push(n("mode","mode",["auto","date","time"])),s?r.push({type:"grid",name:"",schema:[n("hour_format","hf",["auto","24","12"]),{name:"minute_step",selector:{number:{min:1,max:30,step:1,mode:"box"}}}]},{type:"grid",name:"",schema:[n("apply_mode","am",["auto","confirm"]),{name:"show_seconds",selector:{boolean:{}}}]}):r.push(n("apply_mode","am",["auto","confirm"])),{schema:[{name:"entity",required:!0,selector:{entity:{filter:{domain:fe}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{type:"expandable",name:"",flatten:!0,title:i("sec_picker"),icon:"mdi:calendar-clock",schema:r},{type:"expandable",name:"",flatten:!0,title:i("sec_display"),icon:"mdi:palette-outline",schema:[{name:"icon_color",selector:{ui_color:{default_color:"blue"}}},{type:"grid",name:"",schema:[n("display_mode","dm",["expandable","inline"]),n("secondary_info","si",["none","last-changed","last-updated"])]},{name:"haptics",selector:{boolean:{}}}]},{type:"expandable",name:"",flatten:!0,title:i("sec_icon"),icon:"mdi:gesture-tap",schema:[{name:"icon_entity",selector:{entity:{filter:{domain:ge}}}},n("icon_tap_action","ita",["more-info","toggle","none"])]}],computeLabel:e=>i(e.name),computeHelper:e=>Ne[e.name]?i(Ne[e.name]):void 0}}(this.hass,this._config),t={...He,...this._config};return L`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${e.schema}
        .computeLabel=${e.computeLabel}
        .computeHelper=${e.computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}e([he({attribute:!1})],Ve.prototype,"hass",void 0),e([me()],Ve.prototype,"_config",void 0),e([me()],Ve.prototype,"_ready",void 0),customElements.get(Ue)||customElements.define(Ue,Ve);const Re="cupertino-date-time-picker-card",Fe="cupertino-time-picker-card",Le=e=>String(e).padStart(2,"0");function We(e,t){const i=e.states[t];return!!i&&fe.includes(be(t))&&Ae(i,"auto").length>0}class Ke extends re{constructor(){super(...arguments),this._open=null,this._draft=null,this._narrow=!1,this._changed=new Set,this._sent=null,this._memo=new Map}static getConfigElement(){return document.createElement(Ue)}static getStubConfig(e,t=[],i=[]){return{entity:[...t,...i,...Object.keys(e.states)].find(t=>We(e,t))??""}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entity&&!fe.includes(be(e.entity)))throw new Error(`Unsupported entity: ${e.entity}. Use one of: ${fe.join(", ")}`);this._config={mode:"auto",hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0,...e},this._open=null,this._draft=null,this._changed.clear()}getCardSize(){return this._open?5:1}getGridOptions(){return{columns:this._parts.includes("date")||!this._stateObj?12:6,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof ResizeObserver&&(this._resizeObserver??=new ResizeObserver(e=>{const t=e[0]?.contentRect.width??0;t>0&&(this._narrow=t<330)}),this._resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),window.clearTimeout(this._applyTimer),window.clearTimeout(this._pendingTimer)}get _stateObj(){return this._config?.entity?this.hass?.states[this._config.entity]:void 0}get _iconStateObj(){const e=this._config?.icon_entity;return e?this.hass?.states[e]:this._stateObj}get _parts(){const e=this._stateObj;return e?Ae(e,this._config?.mode):[]}get _inline(){return"inline"===this._config?.display_mode}get _twelveHour(){return function(e,t){if("12"===e)return!0;if("24"===e)return!1;const i=t?.locale?.time_format;if("12"===i)return!0;if("24"===i)return!1;const n="system"===i?void 0:Pe(t);try{const e=new Intl.DateTimeFormat(n,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}catch{return!1}}(this._config?.hour_format,this.hass)}get _minuteStep(){const e=Number(this._config?.minute_step)||1;return Math.min(30,Math.max(1,Math.round(e)))}get _value(){const e=xe(this._stateObj,this.hass);if(!e)return null;const t=e.time?{h:e.time.h,m:Ce(e.time.m,this._minuteStep,60),s:this._config?.show_seconds?e.time.s:0}:null;return{date:this._draft?.date??e.date,time:this._draft?.time??t}}_error(){return this._config?.entity?this._stateObj?this._parts.length?null:je(this.hass,"nothing_to_edit"):`${je(this.hass,"not_found")}: ${this._config.entity}`:je(this.hass,"no_entity")}willUpdate(e){if(e.has("hass")&&this._sent){const e=xe(this._stateObj,this.hass),{value:t,parts:i}=this._sent;!!e&&(!i.includes("date")||Ee(e.date,t.date))&&(!i.includes("time")||ze(e.time,t.time))&&this._clearDraft()}const t=this._parts;!this._inline||!t.length||this._open&&t.includes(this._open)||(this._open=t[0]),this._open&&!t.includes(this._open)&&(this._open=null)}updated(e){e.has("hass")&&this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),e.has("_narrow")&&this.toggleAttribute("narrow",this._narrow)}_clearDraft(){this._sent=null,this._draft=null,this._changed.clear(),window.clearTimeout(this._pendingTimer)}_fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_haptic(e){!1!==this._config?.haptics&&this._fire("haptic",e)}_togglePart(e){we(this._stateObj)||(this._inline?this._open=e:this._open===e?"confirm"===this._config?.apply_mode?this._cancel():this._open=null:this._open=e,this._haptic("light"))}async _iconAction(){const e=this._config;if(!e||!this.hass)return;const t=e.icon_entity||e.entity;let i=e.icon_tap_action??(e.icon_entity?"toggle":"more-info");if("toggle"!==i||e.icon_entity||(i="more-info"),"none"===i||!t)return;if("more-info"===i)return void this._fire("hass-more-info",{entityId:t});const n=be(t),[o,a]=["button","input_button"].includes(n)?[n,"press"]:["scene","script"].includes(n)?[n,"turn_on"]:["homeassistant","toggle"];this._haptic("light");try{await this.hass.callService(o,a,{entity_id:t})}catch(e){this._fire("hass-notification",{message:String(e?.message??e)})}}_onWheelChange(e,t,i){const n=this._value;if(!n)return;const o={date:n.date&&{...n.date},time:n.time&&{...n.time}};if("time"===e&&o.time){const e=o.time,n=e.h>=12;"period"===t?("pm"!==i||n||(e.h+=12),"am"===i&&n&&(e.h-=12)):"h"===t&&this._twelveHour?e.h=Number(i)%12+(n?12:0):e[t]=Number(i)}else if("date"===e&&o.date){const e=o.date;e[t]=Number(i),e.d=Math.min(e.d,Te(e.y,e.mo))}this._draft=o,this._changed.add(e),"confirm"!==this._config?.apply_mode&&(window.clearTimeout(this._applyTimer),this._applyTimer=window.setTimeout(()=>this._apply(),900))}async _apply(){window.clearTimeout(this._applyTimer);const e=this._value,t=this._stateObj,i=[...this._changed];if(!(this._draft&&e&&t&&this.hass&&i.length))return;const n=xe(t,this.hass);if(!!n&&(!i.includes("date")||Ee(n.date,e.date))&&(!i.includes("time")||ze(n.time,e.time)))return void this._clearDraft();const o=function(e,t,i){const n=e.entity_id,o=be(n);switch(o){case"time":return{domain:o,service:"set_value",data:{entity_id:n,time:Se(t.time)}};case"date":return{domain:o,service:"set_value",data:{entity_id:n,date:Me(t.date)}};case"datetime":return{domain:o,service:"set_value",data:{entity_id:n,datetime:`${Me(t.date)} ${Se(t.time)}`}};default:{const e={entity_id:n};return i.includes("date")&&t.date&&(e.date=Me(t.date)),i.includes("time")&&t.time&&(e.time=Se(t.time)),{domain:"input_datetime",service:"set_datetime",data:e}}}}(t,e,i);this._sent={value:e,parts:i},window.clearTimeout(this._pendingTimer),this._pendingTimer=window.setTimeout(()=>this._clearDraft(),5e3);try{await this.hass.callService(o.domain,o.service,o.data),this._haptic("success")}catch(e){this._clearDraft(),this._fire("hass-notification",{message:String(e?.message??e)})}}_confirm(){this._apply(),this._inline||(this._open=null)}_cancel(){window.clearTimeout(this._applyTimer),this._draft=null,this._changed.clear(),this._inline||(this._open=null)}_items(e,t){let i=this._memo.get(e);return i||(i=t(),this._memo.set(e,i)),i}_wheel(e,t,i,n,o){return L`<ctp-wheel-column
      class=${o.wide?"wide":""}
      align=${o.align??"center"}
      .label=${o.label}
      .loop=${!!o.loop&&i.length>5}
      .items=${i}
      .value=${n}
      @wheel-change=${i=>this._onWheelChange(e,t,i.detail.value)}
    ></ctp-wheel-column>`}_timeWheels(e){const t=this._twelveHour,i=this._minuteStep,n=!!this._config?.show_seconds,o=e=>je(this.hass,e),a=t?this._items("h12",()=>Array.from({length:12},(e,t)=>({value:t||12,label:String(t||12)}))):this._items("h24",()=>Array.from({length:24},(e,t)=>({value:t,label:Le(t)}))),s=this._items(`m${i}`,()=>Array.from({length:Math.ceil(60/i)},(e,t)=>({value:t*i,label:Le(t*i)}))),[r,l]=function(e){const t=t=>{try{const i=new Intl.DateTimeFormat(Pe(e),{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,t));return i.find(e=>"dayPeriod"===e.type)?.value}catch{return}};return[t(9)||"AM",t(21)||"PM"]}(this.hass);return L`
      ${this._wheel("time","h",a,t?e.h%12||12:e.h,{loop:!0,align:"end",label:o("hour")})}
      ${this._wheel("time","m",s,e.m,{loop:!0,align:n||t?"center":"start",label:o("minute")})}
      ${n?this._wheel("time","s",this._items("s",()=>Array.from({length:60},(e,t)=>({value:t,label:Le(t)}))),e.s,{loop:!0,align:t?"center":"start",label:o("second")}):K}
      ${t?this._wheel("time","period",this._items(`period-${r}-${l}`,()=>[{value:"am",label:r},{value:"pm",label:l}]),e.h>=12?"pm":"am",{align:"start",label:o("period")}):K}
    `}_dateWheels(e){const t=this.hass?.locale?.language??this.hass?.language??"",i=(new Date).getFullYear(),n=Math.min(i-10,e.y),o=Math.max(i+10,e.y),a=Te(e.y,e.mo),s=this._narrow?"short":"long",r={day:()=>this._wheel("date","d",this._items(`d${a}`,()=>Array.from({length:a},(e,t)=>({value:t+1,label:String(t+1)}))),e.d,{loop:!0,label:je(this.hass,"day")}),month:()=>this._wheel("date","mo",this._items(`mo-${t}-${s}`,()=>function(e,t="long"){const i=new Intl.DateTimeFormat(Pe(e),{month:t});return Array.from({length:12},(t,n)=>{const o=i.format(new Date(2e3,n,1));return o.charAt(0).toLocaleUpperCase(Pe(e))+o.slice(1)})}(this.hass,s).map((e,t)=>({value:t+1,label:e}))),e.mo,{loop:!0,label:je(this.hass,"month"),wide:!0}),year:()=>this._wheel("date","y",this._items(`y${n}-${o}`,()=>Array.from({length:o-n+1},(e,t)=>({value:n+t,label:String(n+t)}))),e.y,{label:je(this.hass,"year")})};return function(e){try{const t=new Intl.DateTimeFormat(Pe(e),{day:"numeric",month:"long",year:"numeric"}).formatToParts(new Date(2e3,11,24)).map(e=>e.type).filter(e=>"day"===e||"month"===e||"year"===e);return 3===t.length?t:["day","month","year"]}catch{return["day","month","year"]}}(this.hass).map(e=>r[e]())}_secondary(){const e=this._config?.secondary_info,t=this._stateObj;if(!t||!e||"none"===e)return K;const i="last-updated"===e?t.last_updated:t.last_changed;return L`<span class="secondary">${function(e,t){const i=(new Date(e).getTime()-Date.now())/1e3;if(isNaN(i))return"";const n=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60]],o=new Intl.RelativeTimeFormat(Pe(t),{numeric:"auto"});for(const[e,a]of n)if(Math.abs(i)>=a)return De(o.format(Math.round(i/a),e),t);return De(o.format(Math.round(i),"second"),t)}(i,this.hass)}</span>`}_pill(e,t){const i="date"===e?t?.date:t?.time,n=i?"date"===e?function(e,t){const i=new Date(e.y,e.mo-1,e.d);try{return new Intl.DateTimeFormat(Pe(t),{day:"numeric",month:"short",year:"numeric"}).format(i)}catch{return Me(e)}}(i,this.hass):function(e,t,i,n){const o=new Date(2e3,0,1,e.h,e.m,e.s);try{return new Intl.DateTimeFormat(Pe(n),{hour:t?"numeric":"2-digit",minute:"2-digit",second:i?"2-digit":void 0,hourCycle:t?"h12":"h23"}).format(o)}catch{return Se(e).slice(0,i?8:5)}}(i,this._twelveHour,!!this._config?.show_seconds,this.hass):"– –",o=this._open===e,a=this._changed.has(e)&&!!this._draft;return L`<button
      class="pill ${o?"active":""} ${a?"draft":""}"
      ?disabled=${we(this._stateObj)}
      aria-expanded=${o?"true":"false"}
      aria-label="${je(this.hass,e)}: ${n}"
      @click=${()=>this._togglePart(e)}
    >
      ${n}
    </button>`}render(){if(!this._config||!this.hass)return K;const e=this._config,t=this._error(),i=this._stateObj,n=this._iconStateObj,o=e.name??i?.attributes.friendly_name??e.entity??"",a=this._value,s=we(i),r=this._parts,l=!t&&a&&this._open?this._open:null,c="confirm"===e.apply_mode,d=e.icon_tap_action??(e.icon_entity?"toggle":"more-info"),h=e.icon_entity?function(e){if(we(e))return!1;const t=be(e.entity_id);return!!["button","input_button","scene"].includes(t)||["on","open","opening","closing","playing","home"].includes(e.state)}(n):!s&&!t,m=e.icon_entity?n?.attributes.friendly_name??e.icon_entity:o,u="toggle"===d&&e.icon_entity?je(this.hass,"toggle_aria",{name:m}):je(this.hass,"more_info_aria",{name:m});return L`
      <ha-card style="--ctp-color:${_=e.icon_color,_&&"none"!==_?ve.has(_)?"disabled"===_?"var(--disabled-color, #bdbdbd)":`var(--${_}-color)`:_:"var(--blue-color, #2196f3)"}">
        <div class="container">
          <div class="row">
            <button
              class="shape ${h?"":"inactive"}"
              aria-label=${u}
              aria-pressed=${"toggle"===d&&e.icon_entity?String(h):K}
              ?disabled=${"none"===d}
              @click=${this._iconAction}
            >
              <ha-state-icon
                .hass=${this.hass}
                .stateObj=${n}
                .icon=${e.icon||(n?void 0:"mdi:calendar-clock")}
              ></ha-state-icon>
            </button>
            <div class="info">
              <span class="primary">${o}</span>
              ${t?L`<span class="secondary error">${t}</span>`:s?L`<span class="secondary">${je(this.hass,"unavailable")}</span>`:this._secondary()}
            </div>
            ${t?K:L`<div class="pills">${r.map(e=>this._pill(e,a))}</div>`}
          </div>
          <div class="collapse ${l?"open":""}">
            <div class="collapse-inner">
              ${l&&a?L`
                    <div
                      class="wheels ${l}"
                      role="group"
                      aria-label=${je(this.hass,l)}
                      @wheel-tick=${()=>this._haptic("selection")}
                    >
                      <div class="band"></div>
                      ${"date"===l&&a.date?this._dateWheels(a.date):K}
                      ${"time"===l&&a.time?this._timeWheels(a.time):K}
                    </div>
                    ${c?L`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>${je(this.hass,"cancel")}</button>
                          <button class="text-button strong" ?disabled=${!this._draft} @click=${this._confirm}>
                            ${je(this.hass,"done")}
                          </button>
                        </div>`:K}
                  `:K}
            </div>
          </div>
        </div>
      </ha-card>
    `;var _}}Ke.styles=s`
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
      --ctp-inactive: var(--disabled-text-color, #9e9e9e);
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
    }
    .container {
      display: flex;
      flex-direction: column;
      padding: var(--spacing);
      box-sizing: border-box;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--spacing);
      min-height: var(--icon-size);
    }
    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }

    /* Mushroom shape icon */
    .shape {
      appearance: none;
      border: none;
      padding: 0;
      margin: 0;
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
      --mdc-icon-size: var(--mush-icon-symbol-size, 0.667em);
      font-size: var(--icon-size);
    }
    .shape:active:not([disabled]) {
      transform: scale(0.94);
    }
    .shape:focus-visible {
      outline: 2px solid var(--ctp-color);
      outline-offset: 2px;
    }
    .shape[disabled] {
      cursor: default;
    }
    .shape.inactive {
      color: var(--ctp-inactive);
      background-color: color-mix(in srgb, var(--ctp-inactive) 20%, transparent);
    }
    .shape ha-state-icon {
      display: flex;
      line-height: 0;
    }

    .info {
      flex: 1 1 80px;
      min-width: 80px;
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

    /* iOS compact date/time "pills" */
    .pills {
      display: flex;
      gap: 6px;
      margin-left: auto;
    }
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
      white-space: nowrap;
      cursor: pointer;
      transition: color 180ms ease, background-color 180ms ease, transform 120ms ease;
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
    @media (prefers-reduced-motion: reduce) {
      .collapse,
      .collapse.open .collapse-inner {
        transition: none;
        animation: none;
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
    .wheels.date {
      max-width: 360px;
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
    /* Day and year take the width of their numbers, the month gets the rest. */
    .wheels.date ctp-wheel-column {
      flex: 0 0 auto;
    }
    .wheels.date ctp-wheel-column.wide {
      flex: 1 1 0;
      min-width: 0;
      max-width: 170px;
    }
    :host([narrow]) .wheels {
      --ctp-wheel-auto-font-size: 19px;
      --ctp-wheel-item-padding: 0 6px;
    }
    :host([narrow]) .pill {
      padding: 6px 9px;
      font-size: 16px;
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
  `,e([he({attribute:!1})],Ke.prototype,"hass",void 0),e([me()],Ke.prototype,"_config",void 0),e([me()],Ke.prototype,"_open",void 0),e([me()],Ke.prototype,"_draft",void 0),e([me()],Ke.prototype,"_narrow",void 0),customElements.get(Re)||customElements.define(Re,Ke),customElements.get(Fe)||customElements.define(Fe,class extends Ke{});const qe=window;qe.customCards=qe.customCards||[],qe.customCards.some(e=>e.type===Re)||qe.customCards.push({type:Re,name:"Cupertino Date & Time Picker",description:"iOS-style wheel picker for dates and times (input_datetime, date, time, datetime), in Mushroom style.",preview:!0,documentationURL:"https://github.com/Michirieger/cupertino-date-time-picker-card",getEntitySuggestion:(e,t)=>We(e,t)?{config:{type:`custom:${Re}`,entity:t}}:null}),console.info("%c CUPERTINO-DATE-TIME-PICKER-CARD %c 2.0.4 ","color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px","color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px");export{Ke as CupertinoDateTimePickerCard};
