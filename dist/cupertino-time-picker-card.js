function t(t,e,i,n){var o,s=arguments.length,a=s<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,i,n);else for(var r=t.length-1;r>=0;r--)(o=t[r])&&(a=(s<3?o(a):s>3?o(e,i,a):o(e,i))||a);return s>3&&a&&Object.defineProperty(e,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new s(i,t,n)},r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,n))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,m=globalThis,_=m.trustedTypes,f=_?_.emptyScript:"",g=m.reactiveElementPolyfillSupport,y=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&c(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const s=n?.call(this);o?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=n;const s=o.fromAttribute(e,t.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const s=this.constructor;if(!1===n&&(o=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??b)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==o||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[y("elementProperties")]=new Map,w[y("finalized")]=new Map,g?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,k=t=>t,x=A.trustedTypes,E=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,P=`<${C}>`,T=document,z=()=>T.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,H=Array.isArray,O="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,I=/>/g,D=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,F=/"/g,L=/^(?:script|style|textarea|title)$/i,V=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),B=new WeakMap,q=T.createTreeWalker(T,129);function Z(t,e){if(!H(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const G=(t,e)=>{const i=t.length-1,n=[];let o,s=2===e?"<svg>":3===e?"<math>":"",a=U;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,h=0;for(;h<i.length&&(a.lastIndex=h,l=a.exec(i),null!==l);)h=a.lastIndex,a===U?"!--"===l[1]?a=j:void 0!==l[1]?a=I:void 0!==l[2]?(L.test(l[2])&&(o=RegExp("</"+l[2],"g")),a=D):void 0!==l[3]&&(a=D):a===D?">"===l[0]?(a=o??U,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?D:'"'===l[3]?F:R):a===F||a===R?a=D:a===j||a===I?a=U:(a=D,o=void 0);const d=a===D&&t[e+1].startsWith("/>")?" ":"";s+=a===U?i+P:c>=0?(n.push(r),i.slice(0,c)+M+i.slice(c)+S+d):i+S+(-2===c?e:d)}return[Z(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class Y{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,s=0;const a=t.length-1,r=this.parts,[l,c]=G(t,e);if(this.el=Y.createElement(l,i),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=q.nextNode())&&r.length<a;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(M)){const e=c[s++],i=n.getAttribute(t).split(S),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:a[2],strings:i,ctor:"."===a[1]?et:"?"===a[1]?it:"@"===a[1]?nt:tt}),n.removeAttribute(t)}else t.startsWith(S)&&(r.push({type:6,index:o}),n.removeAttribute(t));if(L.test(n.tagName)){const t=n.textContent.split(S),e=t.length-1;if(e>0){n.textContent=x?x.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],z()),q.nextNode(),r.push({type:2,index:++o});n.append(t[e],z())}}}else if(8===n.nodeType)if(n.data===C)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(S,t+1));)r.push({type:7,index:o}),t+=S.length-1}o++}}static createElement(t,e){const i=T.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,n){if(e===W)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const s=N(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),void 0===s?o=void 0:(o=new s(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=J(t,o._$AS(t,e.values),o,n)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??T).importNode(e,!0);q.currentNode=n;let o=q.nextNode(),s=0,a=0,r=i[0];for(;void 0!==r;){if(s===r.index){let e;2===r.type?e=new X(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new ot(o,this,t)),this._$AV.push(e),r=i[++a]}s!==r?.index&&(o=q.nextNode(),s++)}return q.currentNode=T,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),N(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>H(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Q(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new Y(t)),e}k(t){H(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new X(this.O(z()),this.O(z()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,n){const o=this.strings;let s=!1;if(void 0===o)t=J(this,t,e,0),s=!N(t)||t!==this._$AH&&t!==W,s&&(this._$AH=t);else{const n=t;let a,r;for(t=o[0],a=0;a<o.length-1;a++)r=J(this,n[i+a],e,a),r===W&&(r=this._$AH[a]),s||=!N(r)||r!==this._$AH[a],r===K?t=K:t!==K&&(t+=(r??"")+o[a+1]),this._$AH[a]=r}s&&!n&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class nt extends tt{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??K)===W)return;const i=this._$AH,n=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==K&&(i===K||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const st=A.litHtmlPolyfillSupport;st?.(Y,X),(A.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class rt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new X(e.insertBefore(z(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}rt._$litElement$=!0,rt.finalized=!0,at.litElementHydrateSupport?.({LitElement:rt});const lt=at.litElementPolyfillSupport;lt?.({LitElement:rt}),(at.litElementVersions??=[]).push("4.2.2");const ct={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},ht=(t=ct,e,i)=>{const{kind:n,metadata:o}=i;let s=globalThis.litPropertyMetadata.get(o);if(void 0===s&&globalThis.litPropertyMetadata.set(o,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function dt(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ut(t){return dt({...t,state:!0,attribute:!1})}class pt extends rt{constructor(){super(...arguments),this.items=[],this.value=0,this.loop=!1,this.itemHeight=34,this.visibleCount=5,this.align="center",this.label="",this._touching=!1,this._interacting=!1,this._lastCenter=-1,this._itemEls=[],this._onScroll=()=>{this._interacting=!0,this._raf||(this._raf=requestAnimationFrame(()=>{this._raf=void 0,this._paint()})),window.clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>this._settle(),150)},this._onScrollEnd=()=>{window.clearTimeout(this._settleTimer),this._settle()},this._onTouchStart=()=>{this._touching=!0,this._interacting=!0},this._onTouchEnd=()=>{this._touching=!1,window.clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>this._settle(),150)}}get _repeats(){return this.loop?9:1}get _viewport(){return this.renderRoot.querySelector(".viewport")}get _padding(){return(this.visibleCount-1)/2*this.itemHeight}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._settleTimer),this._raf&&cancelAnimationFrame(this._raf)}updated(t){(t.has("items")||t.has("loop"))&&(this._itemEls=Array.from(this.renderRoot.querySelectorAll(".item"))),(t.has("value")||t.has("items")||t.has("loop"))&&!this._interacting&&this._scrollToValue(!1)}_scrollToValue(t){const e=this._viewport,i=this.items.length;if(!e||!i)return;const n=this.items.findIndex(t=>t.value===this.value);if(n<0)return;const o=(Math.floor(this._repeats/2)*i+n)*this.itemHeight;Math.abs(e.scrollTop-o)<1||(e.scrollTo({top:o,behavior:t?"smooth":"instant"}),this._lastCenter=Math.round(o/this.itemHeight)),this._paint()}_paint(){const t=this._viewport;if(!t)return;const e=this.itemHeight,i=t.scrollTop/e,n=Math.round(i),o=Math.ceil(this.visibleCount/2)+1;n!==this._lastCenter&&-1!==this._lastCenter&&this._interacting&&this.dispatchEvent(new CustomEvent("wheel-tick",{bubbles:!0,composed:!0})),this._lastCenter=n;const s=Math.max(0,n-o-2),a=Math.min(this._itemEls.length-1,n+o+2);for(let t=s;t<=a;t++){const s=this._itemEls[t],a=t-i,r=Math.abs(a);if(r>o){s.style.visibility="hidden";continue}const l=Math.max(-90,Math.min(90,21*a)),c=(Math.sin(l*Math.PI/180)*(180/Math.PI/21)-a)*e;s.style.visibility="visible",s.style.transform=`translateY(${c}px) rotateX(${-l}deg)`,s.style.opacity=String(Math.max(0,1-.3*r)),s.classList.toggle("selected",t===n)}}_settle(){if(this._touching)return;const t=this._viewport,e=this.items.length;if(!t||!e)return;const i=this.itemHeight,n=Math.round(t.scrollTop/i);if(Math.abs(t.scrollTop-n*i)>1)return void t.scrollTo({top:n*i,behavior:"smooth"});const o=this.items[(n%e+e)%e];if(this.loop){const o=Math.floor(this._repeats/2)*e+n%e;o!==n&&(t.scrollTo({top:o*i,behavior:"instant"}),this._lastCenter=o,this._paint())}this._interacting=!1,o.value!==this.value&&(this.value=o.value,this.dispatchEvent(new CustomEvent("wheel-change",{detail:{value:o.value},bubbles:!0,composed:!0})))}_onItemClick(t){const e=this._viewport;e&&(this._interacting=!0,e.scrollTo({top:t*this.itemHeight,behavior:"smooth"}))}_onKeyDown(t){const e=this._viewport;if(!e)return;const i={ArrowUp:-1,ArrowDown:1,PageUp:-3,PageDown:3}[t.key];void 0!==i&&(t.preventDefault(),this._interacting=!0,e.scrollBy({top:i*this.itemHeight,behavior:"smooth"}))}render(){const t=[];for(let e=0;e<this._repeats;e++)t.push(...this.items);const e=this._padding,i=this.items.find(t=>t.value===this.value);return V`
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
        ${t.map((t,e)=>V`<div class="item" @click=${()=>this._onItemClick(e)}>${t.label}</div>`)}
        <div style="height:${e}px"></div>
      </div>
    `}}pt.styles=a`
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
  `,t([dt({attribute:!1})],pt.prototype,"items",void 0),t([dt({attribute:!1})],pt.prototype,"value",void 0),t([dt({type:Boolean})],pt.prototype,"loop",void 0),t([dt({type:Number,attribute:"item-height"})],pt.prototype,"itemHeight",void 0),t([dt({type:Number,attribute:"visible-count"})],pt.prototype,"visibleCount",void 0),t([dt({reflect:!0})],pt.prototype,"align",void 0),t([dt()],pt.prototype,"label",void 0),customElements.get("ctp-wheel-column")||customElements.define("ctp-wheel-column",pt);const mt={done:"Done",cancel:"Cancel",unavailable:"Unavailable",no_entity:"Select an input_datetime or time entity",not_found:"Entity not found",no_time:"This input_datetime has no time",hour:"Hour",minute:"Minute",second:"Second",period:"AM/PM",entity:"Entity",name:"Name",icon:"Icon",icon_color:"Icon color",hour_format:"Hour format",minute_step:"Minute interval",show_seconds:"Show seconds",display_mode:"Display",apply_mode:"Apply value",secondary_info:"Secondary information",haptics:"Haptic feedback",hf_auto:"Automatic (user profile)",hf_12:"12 hours (AM/PM)",hf_24:"24 hours",dm_expandable:"Expandable (tap the time)",dm_inline:"Always open",am_auto:"Automatically after scrolling",am_confirm:"With Done button",si_none:"None","si_last-changed":"Last changed","si_last-updated":"Last updated"},_t={en:mt,de:{done:"Fertig",cancel:"Abbrechen",unavailable:"Nicht verfügbar",no_entity:"Wähle eine input_datetime- oder time-Entität",not_found:"Entität nicht gefunden",no_time:"Dieses input_datetime hat keine Uhrzeit",hour:"Stunde",minute:"Minute",second:"Sekunde",period:"AM/PM",entity:"Entität",name:"Name",icon:"Symbol",icon_color:"Symbolfarbe",hour_format:"Stundenformat",minute_step:"Minutenschritte",show_seconds:"Sekunden anzeigen",display_mode:"Darstellung",apply_mode:"Wert übernehmen",secondary_info:"Zusatzinformation",haptics:"Haptisches Feedback",hf_auto:"Automatisch (Benutzerprofil)",hf_12:"12 Stunden (AM/PM)",hf_24:"24 Stunden",dm_expandable:"Ausklappbar (Uhrzeit antippen)",dm_inline:"Immer geöffnet",am_auto:"Automatisch nach dem Scrollen",am_confirm:"Mit Fertig-Button",si_none:"Keine","si_last-changed":"Zuletzt geändert","si_last-updated":"Zuletzt aktualisiert"},fr:{done:"OK",cancel:"Annuler",unavailable:"Indisponible",no_entity:"Sélectionnez une entité input_datetime ou time",not_found:"Entité introuvable",no_time:"Cet input_datetime n'a pas d'heure",hour:"Heure",minute:"Minute",second:"Seconde",period:"AM/PM",entity:"Entité",name:"Nom",icon:"Icône",icon_color:"Couleur de l'icône",hour_format:"Format de l'heure",minute_step:"Intervalle des minutes",show_seconds:"Afficher les secondes",display_mode:"Affichage",apply_mode:"Appliquer la valeur",secondary_info:"Information secondaire",haptics:"Retour haptique",hf_auto:"Automatique (profil utilisateur)",hf_12:"12 heures (AM/PM)",hf_24:"24 heures",dm_expandable:"Dépliable (toucher l'heure)",dm_inline:"Toujours ouvert",am_auto:"Automatiquement après le défilement",am_confirm:"Avec bouton OK",si_none:"Aucune","si_last-changed":"Dernière modification","si_last-updated":"Dernière mise à jour"},es:{done:"OK",cancel:"Cancelar",unavailable:"No disponible",no_entity:"Selecciona una entidad input_datetime o time",not_found:"Entidad no encontrada",no_time:"Este input_datetime no tiene hora",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidad",name:"Nombre",icon:"Icono",icon_color:"Color del icono",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Visualización",apply_mode:"Aplicar valor",secondary_info:"Información secundaria",haptics:"Respuesta háptica",hf_auto:"Automático (perfil de usuario)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Desplegable (tocar la hora)",dm_inline:"Siempre abierto",am_auto:"Automáticamente al desplazar",am_confirm:"Con botón OK",si_none:"Ninguna","si_last-changed":"Último cambio","si_last-updated":"Última actualización"},it:{done:"Fine",cancel:"Annulla",unavailable:"Non disponibile",no_entity:"Seleziona un'entità input_datetime o time",not_found:"Entità non trovata",no_time:"Questo input_datetime non ha un orario",hour:"Ora",minute:"Minuto",second:"Secondo",period:"AM/PM",entity:"Entità",name:"Nome",icon:"Icona",icon_color:"Colore dell'icona",hour_format:"Formato ora",minute_step:"Intervallo minuti",show_seconds:"Mostra secondi",display_mode:"Visualizzazione",apply_mode:"Applica valore",secondary_info:"Informazione secondaria",haptics:"Feedback aptico",hf_auto:"Automatico (profilo utente)",hf_12:"12 ore (AM/PM)",hf_24:"24 ore",dm_expandable:"Espandibile (tocca l'orario)",dm_inline:"Sempre aperto",am_auto:"Automaticamente dopo lo scorrimento",am_confirm:"Con pulsante Fine",si_none:"Nessuna","si_last-changed":"Ultima modifica","si_last-updated":"Ultimo aggiornamento"},nl:{done:"Gereed",cancel:"Annuleer",unavailable:"Niet beschikbaar",no_entity:"Kies een input_datetime- of time-entiteit",not_found:"Entiteit niet gevonden",no_time:"Deze input_datetime heeft geen tijd",hour:"Uur",minute:"Minuut",second:"Seconde",period:"AM/PM",entity:"Entiteit",name:"Naam",icon:"Pictogram",icon_color:"Pictogramkleur",hour_format:"Uurnotatie",minute_step:"Minuteninterval",show_seconds:"Seconden tonen",display_mode:"Weergave",apply_mode:"Waarde toepassen",secondary_info:"Aanvullende informatie",haptics:"Haptische feedback",hf_auto:"Automatisch (gebruikersprofiel)",hf_12:"12 uur (AM/PM)",hf_24:"24 uur",dm_expandable:"Uitklapbaar (tik op de tijd)",dm_inline:"Altijd open",am_auto:"Automatisch na het scrollen",am_confirm:"Met Gereed-knop",si_none:"Geen","si_last-changed":"Laatst gewijzigd","si_last-updated":"Laatst bijgewerkt"},pt:{done:"OK",cancel:"Cancelar",unavailable:"Indisponível",no_entity:"Selecione uma entidade input_datetime ou time",not_found:"Entidade não encontrada",no_time:"Este input_datetime não tem hora",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidade",name:"Nome",icon:"Ícone",icon_color:"Cor do ícone",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Exibição",apply_mode:"Aplicar valor",secondary_info:"Informação secundária",haptics:"Feedback háptico",hf_auto:"Automático (perfil do usuário)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Expansível (toque na hora)",dm_inline:"Sempre aberto",am_auto:"Automaticamente após rolar",am_confirm:"Com botão OK",si_none:"Nenhuma","si_last-changed":"Última alteração","si_last-updated":"Última atualização"},pl:{done:"Gotowe",cancel:"Anuluj",unavailable:"Niedostępne",no_entity:"Wybierz encję input_datetime lub time",not_found:"Nie znaleziono encji",no_time:"Ten input_datetime nie ma godziny",hour:"Godzina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Encja",name:"Nazwa",icon:"Ikona",icon_color:"Kolor ikony",hour_format:"Format godziny",minute_step:"Krok minut",show_seconds:"Pokaż sekundy",display_mode:"Wyświetlanie",apply_mode:"Zastosuj wartość",secondary_info:"Informacja dodatkowa",haptics:"Wibracje",hf_auto:"Automatycznie (profil użytkownika)",hf_12:"12 godzin (AM/PM)",hf_24:"24 godziny",dm_expandable:"Rozwijane (dotknij godziny)",dm_inline:"Zawsze otwarte",am_auto:"Automatycznie po przewinięciu",am_confirm:"Z przyciskiem Gotowe",si_none:"Brak","si_last-changed":"Ostatnia zmiana","si_last-updated":"Ostatnia aktualizacja"},sv:{done:"Klar",cancel:"Avbryt",unavailable:"Inte tillgänglig",no_entity:"Välj en input_datetime- eller time-entitet",not_found:"Entiteten hittades inte",no_time:"Denna input_datetime har ingen tid",hour:"Timme",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Namn",icon:"Ikon",icon_color:"Ikonfärg",hour_format:"Timformat",minute_step:"Minutintervall",show_seconds:"Visa sekunder",display_mode:"Visning",apply_mode:"Tillämpa värde",secondary_info:"Sekundär information",haptics:"Haptisk återkoppling",hf_auto:"Automatiskt (användarprofil)",hf_12:"12 timmar (AM/PM)",hf_24:"24 timmar",dm_expandable:"Expanderbar (tryck på tiden)",dm_inline:"Alltid öppen",am_auto:"Automatiskt efter scrollning",am_confirm:"Med Klar-knapp",si_none:"Ingen","si_last-changed":"Senast ändrad","si_last-updated":"Senast uppdaterad"},da:{done:"Færdig",cancel:"Annuller",unavailable:"Ikke tilgængelig",no_entity:"Vælg en input_datetime- eller time-enhed",not_found:"Enheden blev ikke fundet",no_time:"Denne input_datetime har intet klokkeslæt",hour:"Time",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Enhed",name:"Navn",icon:"Ikon",icon_color:"Ikonfarve",hour_format:"Timeformat",minute_step:"Minutinterval",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Anvend værdi",secondary_info:"Sekundær information",haptics:"Haptisk feedback",hf_auto:"Automatisk (brugerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Udfoldelig (tryk på tiden)",dm_inline:"Altid åben",am_auto:"Automatisk efter rulning",am_confirm:"Med Færdig-knap",si_none:"Ingen","si_last-changed":"Senest ændret","si_last-updated":"Senest opdateret"},nb:{done:"Ferdig",cancel:"Avbryt",unavailable:"Utilgjengelig",no_entity:"Velg en input_datetime- eller time-entitet",not_found:"Fant ikke entiteten",no_time:"Denne input_datetime har ikke klokkeslett",hour:"Time",minute:"Minutt",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Navn",icon:"Ikon",icon_color:"Ikonfarge",hour_format:"Timeformat",minute_step:"Minuttintervall",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Bruk verdi",secondary_info:"Sekundær informasjon",haptics:"Haptisk tilbakemelding",hf_auto:"Automatisk (brukerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Utvidbar (trykk på tiden)",dm_inline:"Alltid åpen",am_auto:"Automatisk etter rulling",am_confirm:"Med Ferdig-knapp",si_none:"Ingen","si_last-changed":"Sist endret","si_last-updated":"Sist oppdatert"},fi:{done:"Valmis",cancel:"Kumoa",unavailable:"Ei saatavilla",no_entity:"Valitse input_datetime- tai time-entiteetti",not_found:"Entiteettiä ei löytynyt",no_time:"Tässä input_datetimessa ei ole kellonaikaa",hour:"Tunti",minute:"Minuutti",second:"Sekunti",period:"AM/PM",entity:"Entiteetti",name:"Nimi",icon:"Kuvake",icon_color:"Kuvakkeen väri",hour_format:"Tuntimuoto",minute_step:"Minuuttiväli",show_seconds:"Näytä sekunnit",display_mode:"Näkymä",apply_mode:"Arvon käyttöönotto",secondary_info:"Lisätieto",haptics:"Haptinen palaute",hf_auto:"Automaattinen (käyttäjäprofiili)",hf_12:"12 tuntia (AM/PM)",hf_24:"24 tuntia",dm_expandable:"Laajennettava (napauta aikaa)",dm_inline:"Aina auki",am_auto:"Automaattisesti vierityksen jälkeen",am_confirm:"Valmis-painikkeella",si_none:"Ei mitään","si_last-changed":"Viimeksi muutettu","si_last-updated":"Viimeksi päivitetty"},cs:{done:"Hotovo",cancel:"Zrušit",unavailable:"Nedostupné",no_entity:"Vyberte entitu input_datetime nebo time",not_found:"Entita nenalezena",no_time:"Tento input_datetime nemá čas",hour:"Hodina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Entita",name:"Název",icon:"Ikona",icon_color:"Barva ikony",hour_format:"Formát hodin",minute_step:"Krok minut",show_seconds:"Zobrazit sekundy",display_mode:"Zobrazení",apply_mode:"Použití hodnoty",secondary_info:"Doplňující informace",haptics:"Haptická odezva",hf_auto:"Automaticky (uživatelský profil)",hf_12:"12 hodin (AM/PM)",hf_24:"24 hodin",dm_expandable:"Rozbalovací (klepněte na čas)",dm_inline:"Vždy otevřené",am_auto:"Automaticky po posunutí",am_confirm:"S tlačítkem Hotovo",si_none:"Žádné","si_last-changed":"Naposledy změněno","si_last-updated":"Naposledy aktualizováno"},ru:{done:"Готово",cancel:"Отменить",unavailable:"Недоступно",no_entity:"Выберите объект input_datetime или time",not_found:"Объект не найден",no_time:"У этого input_datetime нет времени",hour:"Час",minute:"Минута",second:"Секунда",period:"AM/PM",entity:"Объект",name:"Название",icon:"Значок",icon_color:"Цвет значка",hour_format:"Формат часов",minute_step:"Шаг минут",show_seconds:"Показывать секунды",display_mode:"Отображение",apply_mode:"Применение значения",secondary_info:"Дополнительная информация",haptics:"Тактильный отклик",hf_auto:"Автоматически (профиль пользователя)",hf_12:"12 часов (AM/PM)",hf_24:"24 часа",dm_expandable:"Раскрывающийся (нажмите на время)",dm_inline:"Всегда открыт",am_auto:"Автоматически после прокрутки",am_confirm:"С кнопкой «Готово»",si_none:"Нет","si_last-changed":"Последнее изменение","si_last-updated":"Последнее обновление"},uk:{done:"Готово",cancel:"Скасувати",unavailable:"Недоступно",no_entity:"Виберіть сутність input_datetime або time",not_found:"Сутність не знайдено",no_time:"Цей input_datetime не має часу",hour:"Година",minute:"Хвилина",second:"Секунда",period:"AM/PM",entity:"Сутність",name:"Назва",icon:"Іконка",icon_color:"Колір іконки",hour_format:"Формат годин",minute_step:"Крок хвилин",show_seconds:"Показувати секунди",display_mode:"Відображення",apply_mode:"Застосування значення",secondary_info:"Додаткова інформація",haptics:"Тактильний відгук",hf_auto:"Автоматично (профіль користувача)",hf_12:"12 годин (AM/PM)",hf_24:"24 години",dm_expandable:"Розгортається (торкніться часу)",dm_inline:"Завжди відкрито",am_auto:"Автоматично після прокручування",am_confirm:"З кнопкою «Готово»",si_none:"Немає","si_last-changed":"Остання зміна","si_last-updated":"Останнє оновлення"},ja:{done:"完了",cancel:"キャンセル",unavailable:"利用不可",no_entity:"input_datetime または time エンティティを選択してください",not_found:"エンティティが見つかりません",no_time:"この input_datetime には時刻がありません",hour:"時",minute:"分",second:"秒",period:"午前/午後",entity:"エンティティ",name:"名前",icon:"アイコン",icon_color:"アイコンの色",hour_format:"時刻の形式",minute_step:"分の間隔",show_seconds:"秒を表示",display_mode:"表示",apply_mode:"値の適用",secondary_info:"補足情報",haptics:"触覚フィードバック",hf_auto:"自動(ユーザープロフィール)",hf_12:"12時間制(午前/午後)",hf_24:"24時間制",dm_expandable:"展開式(時刻をタップ)",dm_inline:"常に表示",am_auto:"スクロール後に自動",am_confirm:"完了ボタンで確定",si_none:"なし","si_last-changed":"最終変更","si_last-updated":"最終更新"},"zh-Hans":{done:"完成",cancel:"取消",unavailable:"不可用",no_entity:"请选择 input_datetime 或 time 实体",not_found:"未找到实体",no_time:"此 input_datetime 没有时间",hour:"时",minute:"分",second:"秒",period:"上午/下午",entity:"实体",name:"名称",icon:"图标",icon_color:"图标颜色",hour_format:"小时制",minute_step:"分钟间隔",show_seconds:"显示秒",display_mode:"显示方式",apply_mode:"应用值",secondary_info:"附加信息",haptics:"触感反馈",hf_auto:"自动(用户配置)",hf_12:"12 小时制(上午/下午)",hf_24:"24 小时制",dm_expandable:"可展开(点击时间)",dm_inline:"始终展开",am_auto:"滚动后自动应用",am_confirm:"使用完成按钮",si_none:"无","si_last-changed":"最后更改","si_last-updated":"最后更新"},"zh-Hant":{done:"完成",cancel:"取消",unavailable:"無法使用",no_entity:"請選擇 input_datetime 或 time 實體",not_found:"找不到實體",no_time:"此 input_datetime 沒有時間",hour:"時",minute:"分",second:"秒",period:"上午/下午",entity:"實體",name:"名稱",icon:"圖示",icon_color:"圖示顏色",hour_format:"小時制",minute_step:"分鐘間隔",show_seconds:"顯示秒",display_mode:"顯示方式",apply_mode:"套用數值",secondary_info:"附加資訊",haptics:"觸覺回饋",hf_auto:"自動(使用者設定)",hf_12:"12 小時制(上午/下午)",hf_24:"24 小時制",dm_expandable:"可展開(點擊時間)",dm_inline:"始終展開",am_auto:"捲動後自動套用",am_confirm:"使用完成按鈕",si_none:"無","si_last-changed":"最後變更","si_last-updated":"最後更新"}},ft=["input_datetime","time"],gt=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function yt(t){return t.split(".")[0]}function vt(t){if(!t)return null;const{state:e,attributes:i}=t;if("unavailable"===e||"unknown"===e||!e)return null;if(void 0!==i.hour&&void 0!==i.minute)return{h:Number(i.hour),m:Number(i.minute),s:Number(i.second??0)};const n=e.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);return n?{h:Number(n[1]),m:Number(n[2]),s:Number(n[3]??0)}:null}function bt(t){const e=t=>String(t).padStart(2,"0");return`${e(t.h)}:${e(t.m)}:${e(t.s)}`}function $t(t,e,i){return!(!t||!e)&&(t.h===e.h&&t.m===e.m&&t.s===e.s)}function wt(t){return t?.locale?.language||t?.language||navigator.language||"en"}function At(t,e,i){const n=Math.round(t/e)*e;return n>=i?i-e:n}function kt(t,e){const i=function(t){if(_t[t])return t;const e=t.toLowerCase();if("zh-cn"===e||"zh-sg"===e||"zh"===e||"zh-hans"===e)return"zh-Hans";if("zh-tw"===e||"zh-hk"===e||"zh-mo"===e||"zh-hant"===e)return"zh-Hant";if("no"===e||"nn"===e)return"nb";const i=e.split("-")[0];return"zh"!==i&&_t[i]?i:void 0}(wt(t));return i&&_t[i][e]||mt[e]||e}class xt extends rt{constructor(){super(...arguments),this._computeLabel=t=>kt(this.hass,t.name)}setConfig(t){this._config=t}_schema(){const t=t=>kt(this.hass,t);return[{name:"entity",required:!0,selector:{entity:{domain:["input_datetime","time"]}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"icon_color",selector:{ui_color:{default_color:"blue"}}},{type:"grid",name:"",schema:[{name:"hour_format",selector:{select:{mode:"dropdown",options:["auto","24","12"].map(e=>({value:e,label:t(`hf_${e}`)}))}}},{name:"minute_step",selector:{number:{min:1,max:30,step:1,mode:"box"}}}]},{type:"grid",name:"",schema:[{name:"display_mode",selector:{select:{mode:"dropdown",options:["expandable","inline"].map(e=>({value:e,label:t(`dm_${e}`)}))}}},{name:"apply_mode",selector:{select:{mode:"dropdown",options:["auto","confirm"].map(e=>({value:e,label:t(`am_${e}`)}))}}}]},{name:"secondary_info",selector:{select:{mode:"dropdown",options:["none","last-changed","last-updated"].map(e=>({value:e,label:t(`si_${e}`)}))}}},{type:"grid",name:"",schema:[{name:"show_seconds",selector:{boolean:{}}},{name:"haptics",selector:{boolean:{}}}]}]}_valueChanged(t){const e={...t.detail.value};for(const t of Object.keys(e))""!==e[t]&&void 0!==e[t]||delete e[t];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return K;const t={hour_format:"auto",minute_step:1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",show_seconds:!1,haptics:!0,...this._config};return V`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}t([dt({attribute:!1})],xt.prototype,"hass",void 0),t([ut()],xt.prototype,"_config",void 0),customElements.get("cupertino-time-picker-card-editor")||customElements.define("cupertino-time-picker-card-editor",xt);const Et="cupertino-time-picker-card",Mt=t=>String(t).padStart(2,"0");class St extends rt{constructor(){super(...arguments),this._expanded=!1,this._draft=null,this._sent=null}static getConfigElement(){return document.createElement(`${Et}-editor`)}static getStubConfig(t){return{entity:Object.keys(t.states).find(e=>"input_datetime"===yt(e)&&t.states[e].attributes.has_time||"time"===yt(e))??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(t.entity&&!ft.includes(yt(t.entity)))throw new Error("Only input_datetime and time entities are supported");this._config={hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0,...t},this._expanded="inline"===this._config.display_mode}getCardSize(){return this._expanded?5:1}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._applyTimer),window.clearTimeout(this._pendingTimer)}updated(t){t.has("hass")&&this.toggleAttribute("dark",!!this.hass?.themes?.darkMode)}willUpdate(t){if(t.has("hass")&&this._sent){$t(vt(this._stateObj),this._sent)&&(this._sent=null,this._draft=null,window.clearTimeout(this._pendingTimer))}}get _stateObj(){return this._config?.entity?this.hass?.states[this._config.entity]:void 0}get _twelveHour(){return function(t,e){if("12"===t)return!0;if("24"===t)return!1;const i=e?.locale?.time_format;if("12"===i)return!0;if("24"===i)return!1;const n="system"===i?void 0:wt(e);try{const t=new Intl.DateTimeFormat(n,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}catch{return!1}}(this._config?.hour_format,this.hass)}get _minuteStep(){const t=Number(this._config?.minute_step)||1;return Math.min(30,Math.max(1,Math.round(t)))}get _value(){if(this._draft)return this._draft;const t=vt(this._stateObj);return t?{h:t.h,m:At(t.m,this._minuteStep,60),s:this._config?.show_seconds?t.s:0}:null}_error(){if(!this._config?.entity)return kt(this.hass,"no_entity");const t=this._stateObj;return t?"input_datetime"===yt(t.entity_id)&&!1===t.attributes.has_time?kt(this.hass,"no_time"):null:`${kt(this.hass,"not_found")}: ${this._config.entity}`}get _unavailable(){const t=this._stateObj?.state;return!t||"unavailable"===t||"unknown"===t}_toggle(){"inline"===this._config?.display_mode||this._unavailable||(this._expanded&&"confirm"===this._config?.apply_mode?this._cancel():(this._expanded=!this._expanded,this._haptic("light")))}_moreInfo(){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this._config?.entity},bubbles:!0,composed:!0}))}_haptic(t){!1!==this._config?.haptics&&this.dispatchEvent(new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0}))}_onWheelChange(t,e){const i=this._value;if(!i)return;const n={...i};if("period"===t){const t=i.h>=12;"pm"!==e||t||(n.h=i.h+12),"am"===e&&t&&(n.h=i.h-12)}else if("h"===t&&this._twelveHour){const t=i.h>=12,o=Number(e)%12;n.h=t?o+12:o}else n[t]=Number(e);this._draft=n,"confirm"!==this._config?.apply_mode&&(window.clearTimeout(this._applyTimer),this._applyTimer=window.setTimeout(()=>this._apply(),900))}async _apply(){window.clearTimeout(this._applyTimer);const t=this._draft,e=this._stateObj;if(!t||!e||!this.hass)return;if($t(vt(e),t))return void(this._draft=null);const i=bt(t),n=yt(e.entity_id);this._sent=t,window.clearTimeout(this._pendingTimer),this._pendingTimer=window.setTimeout(()=>{this._sent=null,this._draft=null},5e3);try{"time"===n?await this.hass.callService("time","set_value",{entity_id:e.entity_id,time:i}):await this.hass.callService("input_datetime","set_datetime",{entity_id:e.entity_id,time:i}),this._haptic("success")}catch(t){this._sent=null,this._draft=null,this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:String(t?.message??t)},bubbles:!0,composed:!0}))}}_confirm(){this._apply(),"inline"!==this._config?.display_mode&&(this._expanded=!1)}_cancel(){this._draft=null,"inline"!==this._config?.display_mode&&(this._expanded=!1)}_wheels(t){const e=this._twelveHour,i=this._minuteStep,n=e?Array.from({length:12},(t,e)=>({value:0===e?12:e,label:String(0===e?12:e)})):Array.from({length:24},(t,e)=>({value:e,label:Mt(e)})),o=Array.from({length:Math.ceil(60/i)},(t,e)=>({value:e*i,label:Mt(e*i)})),s=Array.from({length:60},(t,e)=>({value:e,label:Mt(e)})),[a,r]=function(t){const e=e=>{try{const i=new Intl.DateTimeFormat(wt(t),{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,e));return i.find(t=>"dayPeriod"===t.type)?.value}catch{return}};return[e(9)||"AM",e(21)||"PM"]}(this.hass),l=e?t.h%12==0?12:t.h%12:t.h;return V`
      <div class="wheels" @wheel-tick=${()=>this._haptic("selection")}>
        <div class="band"></div>
        <ctp-wheel-column
          align="end"
          .label=${kt(this.hass,"hour")}
          loop
          .items=${n}
          .value=${l}
          @wheel-change=${t=>this._onWheelChange("h",t.detail.value)}
        ></ctp-wheel-column>
        <ctp-wheel-column
          align=${this._config?.show_seconds||e?"center":"start"}
          .label=${kt(this.hass,"minute")}
          .loop=${o.length>5}
          .items=${o}
          .value=${t.m}
          @wheel-change=${t=>this._onWheelChange("m",t.detail.value)}
        ></ctp-wheel-column>
        ${this._config?.show_seconds?V`<ctp-wheel-column
              align=${e?"center":"start"}
              .label=${kt(this.hass,"second")}
              loop
              .items=${s}
              .value=${t.s}
              @wheel-change=${t=>this._onWheelChange("s",t.detail.value)}
            ></ctp-wheel-column>`:K}
        ${e?V`<ctp-wheel-column
              align="start"
              .label=${kt(this.hass,"period")}
              .items=${[{value:"am",label:a},{value:"pm",label:r}]}
              .value=${t.h>=12?"pm":"am"}
              @wheel-change=${t=>this._onWheelChange("period",t.detail.value)}
            ></ctp-wheel-column>`:K}
      </div>
    `}_secondary(){const t=this._config?.secondary_info,e=this._stateObj;if(!e||!t||"none"===t)return K;const i="last-updated"===t?e.last_updated:e.last_changed;return V`<span class="secondary">
      <ha-relative-time .hass=${this.hass} .datetime=${i} capitalize></ha-relative-time>
    </span>`}render(){if(!this._config||!this.hass)return K;const t=this._error(),e=this._stateObj,i=this._config.name??e?.attributes.friendly_name??this._config.entity??"",n=function(t){return t&&"none"!==t?gt.has(t)?"disabled"===t?"var(--disabled-color, #bdbdbd)":`var(--${t}-color)`:t:"var(--blue-color, #2196f3)"}(this._config.icon_color),o=this._value,s=this._unavailable,a="inline"===this._config.display_mode,r=this._expanded&&!!o&&!t,l="confirm"===this._config.apply_mode,c=o?function(t,e,i,n){const o=new Date(2e3,0,1,t.h,t.m,t.s);try{return new Intl.DateTimeFormat(wt(n),{hour:e?"numeric":"2-digit",minute:"2-digit",second:i?"2-digit":void 0,hourCycle:e?"h12":"h23"}).format(o)}catch{return bt(t).slice(0,i?8:5)}}(o,this._twelveHour,!!this._config.show_seconds,this.hass):"– –:– –";return V`
      <ha-card class=${r?"expanded":""} style="--ctp-color:${n}">
        <div class="container">
          <div class="row">
            <div
              class="shape ${s||t?"disabled":""}"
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
              ${t?V`<span class="secondary error">${t}</span>`:s?V`<span class="secondary">${kt(this.hass,"unavailable")}</span>`:this._secondary()}
            </div>
            ${t?K:V`<button
                  class="pill ${r?"active":""} ${this._draft?"draft":""}"
                  ?disabled=${s}
                  ?inert=${a}
                  aria-expanded=${r?"true":"false"}
                  @click=${this._toggle}
                >
                  ${c}
                </button>`}
          </div>
          <div class="collapse ${r?"open":""}">
            <div class="collapse-inner">
              ${r&&o?V`
                    ${this._wheels(o)}
                    ${l?V`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>
                            ${kt(this.hass,"cancel")}
                          </button>
                          <button class="text-button strong" ?disabled=${!this._draft} @click=${this._confirm}>
                            ${kt(this.hass,"done")}
                          </button>
                        </div>`:K}
                  `:K}
            </div>
          </div>
        </div>
      </ha-card>
    `}}St.styles=a`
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
  `,t([dt({attribute:!1})],St.prototype,"hass",void 0),t([ut()],St.prototype,"_config",void 0),t([ut()],St.prototype,"_expanded",void 0),t([ut()],St.prototype,"_draft",void 0),customElements.get(Et)||customElements.define(Et,St);const Ct=window;Ct.customCards=Ct.customCards||[],Ct.customCards.some(t=>t.type===Et)||Ct.customCards.push({type:Et,name:"Cupertino Time Picker Card",description:"iOS-style wheel time picker for input_datetime and time entities, in Mushroom style.",preview:!0,documentationURL:"https://github.com/Michirieger/cupertino-time-picker-card"}),console.info("%c CUPERTINO-TIME-PICKER-CARD %c 1.0.0 ","color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px","color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px");export{St as CupertinoTimePickerCard};
