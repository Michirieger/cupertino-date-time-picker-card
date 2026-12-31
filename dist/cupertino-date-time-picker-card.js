function t(t,e,i,n){var o,a=arguments.length,s=a<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var r=t.length-1;r>=0;r--)(o=t[r])&&(s=(a<3?o(s):a>3?o(e,i,s):o(e,i))||s);return a>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const s=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new a(i,t,n)},r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,n))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:_,getPrototypeOf:m}=Object,u=globalThis,p=u.trustedTypes,f=p?p.emptyScript:"",g=u.reactiveElementPolyfillSupport,y=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&c(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const a=n?.call(this);o?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...h(t),..._(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=n;const a=o.fromAttribute(e,t.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const a=this.constructor;if(!1===n&&(o=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??b)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==o||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[y("elementProperties")]=new Map,k[y("finalized")]=new Map,g?.({ReactiveElement:k}),(u.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,$=t=>t,M=A.trustedTypes,x=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+E,T=`<${z}>`,D=document,C=()=>D.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,j=Array.isArray,I="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,N=/>/g,U=RegExp(`>|${I}(?:([^\\s"'>=/]+)(${I}*=${I}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,R=/"/g,L=/^(?:script|style|textarea|title)$/i,F=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),K=new WeakMap,B=D.createTreeWalker(D,129);function Z(t,e){if(!j(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,n=[];let o,a=2===e?"<svg>":3===e?"<math>":"",s=H;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===H?"!--"===l[1]?s=O:void 0!==l[1]?s=N:void 0!==l[2]?(L.test(l[2])&&(o=RegExp("</"+l[2],"g")),s=U):void 0!==l[3]&&(s=U):s===U?">"===l[0]?(s=o??H,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,r=l[1],s=void 0===l[3]?U:'"'===l[3]?R:V):s===R||s===V?s=U:s===O||s===N?s=H:(s=U,o=void 0);const h=s===U&&t[e+1].startsWith("/>")?" ":"";a+=s===H?i+T:c>=0?(n.push(r),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[Z(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class G{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,a=0;const s=t.length-1,r=this.parts,[l,c]=Y(t,e);if(this.el=G.createElement(l,i),B.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=B.nextNode())&&r.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(S)){const e=c[a++],i=n.getAttribute(t).split(E),s=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?et:"?"===s[1]?it:"@"===s[1]?nt:tt}),n.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:o}),n.removeAttribute(t));if(L.test(n.tagName)){const t=n.textContent.split(E),e=t.length-1;if(e>0){n.textContent=M?M.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],C()),B.nextNode(),r.push({type:2,index:++o});n.append(t[e],C())}}}else if(8===n.nodeType)if(n.data===z)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(E,t+1));)r.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=D.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,n){if(e===W)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const a=P(e)?void 0:e._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=J(t,o._$AS(t,e.values),o,n)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??D).importNode(e,!0);B.currentNode=n;let o=B.nextNode(),a=0,s=0,r=i[0];for(;void 0!==r;){if(a===r.index){let e;2===r.type?e=new X(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new ot(o,this,t)),this._$AV.push(e),r=i[++s]}a!==r?.index&&(o=B.nextNode(),a++)}return B.currentNode=D,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),P(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>j(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(D.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=G.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Q(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new G(t)),e}k(t){j(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new X(this.O(C()),this.O(C()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,n){const o=this.strings;let a=!1;if(void 0===o)t=J(this,t,e,0),a=!P(t)||t!==this._$AH&&t!==W,a&&(this._$AH=t);else{const n=t;let s,r;for(t=o[0],s=0;s<o.length-1;s++)r=J(this,n[i+s],e,s),r===W&&(r=this._$AH[s]),a||=!P(r)||r!==this._$AH[s],r===q?t=q:t!==q&&(t+=(r??"")+o[s+1]),this._$AH[s]=r}a&&!n&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class nt extends tt{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??q)===W)return;const i=this._$AH,n=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const at=A.litHtmlPolyfillSupport;at?.(G,X),(A.litHtmlVersions??=[]).push("3.3.3");const st=globalThis;class rt extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new X(e.insertBefore(C(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}rt._$litElement$=!0,rt.finalized=!0,st.litElementHydrateSupport?.({LitElement:rt});const lt=st.litElementPolyfillSupport;lt?.({LitElement:rt}),(st.litElementVersions??=[]).push("4.2.2");const ct={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},dt=(t=ct,e,i)=>{const{kind:n,metadata:o}=i;let a=globalThis.litPropertyMetadata.get(o);if(void 0===a&&globalThis.litPropertyMetadata.set(o,a=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function ht(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function _t(t){return ht({...t,state:!0,attribute:!1})}class mt extends rt{constructor(){super(...arguments),this.items=[],this.value=0,this.loop=!1,this.itemHeight=34,this.visibleCount=5,this.align="center",this.label="",this._touching=!1,this._dragged=!1,this._interacting=!1,this._startTop=0,this._top=0,this._waited=!1,this._lastCenter=-1,this._corrections=0,this._itemEls=[],this._oldTop=0,this._onScroll=()=>{const t=this._viewport;t?.offsetHeight&&(this._top=t.scrollTop),this._raf||(this._raf=requestAnimationFrame(()=>{this._raf=void 0,this._paint()})),this._scheduleSettle()},this._onScrollEnd=()=>{const t=this._viewport;if(t&&this._interacting){const{scrollTop:e}=t;if(void 0===this._target?Math.abs(e-this._startTop)<1:Math.abs(e-this._target*this.itemHeight)>1)return}this._settle()},this._onUserInput=()=>{this._beginInteraction(),this._drag||this._snap(!0),this._target=void 0,this._waited=!1,this._scheduleSettle()},this._onPointerDown=t=>{this._onUserInput(),this._dragged=!1;const e=this._viewport;"mouse"===t.pointerType&&0===t.button&&e&&(this._endDrag(),this._drag={y:t.clientY,top:e.scrollTop,moved:!1,track:[{y:t.clientY,t:t.timeStamp}]},window.addEventListener("pointermove",this._onDragMove),window.addEventListener("pointerup",this._onDragEnd),window.addEventListener("pointercancel",this._onDragEnd))},this._onDragMove=t=>{const e=this._drag,i=this._viewport;if(e&&i&&"mouse"===t.pointerType){if(!(1&t.buttons))return this._onDragEnd(t);if(!e.moved){if(Math.abs(t.clientY-e.y)<4)return;e.moved=this._dragged=!0,this._snap(!1),i.classList.add("dragging")}e.track=[...e.track.filter(e=>t.timeStamp-e.t<100),{y:t.clientY,t:t.timeStamp}],i.scrollTop=e.top-(t.clientY-e.y)}},this._onDragEnd=t=>{const e=this._drag,i=this._viewport;if(!e||"mouse"!==t.pointerType)return;if(this._endDrag(),!e.moved||!i)return void this._scheduleSettle();const n=e.track.find(e=>t.timeStamp-e.t<100),o=n?(n.y-t.clientY)/Math.max(16,t.timeStamp-n.t):0;this._goTo(Math.round((i.scrollTop+200*o)/this.itemHeight))},this._onTouchStart=()=>{this._touching=!0,this._beginInteraction(),this._target=void 0,this._waited=!1},this._onTouchEnd=t=>{const e=this._viewport;this._touching=Array.from(t.touches).some(t=>!!e?.contains(t.target)),this._scheduleSettle()}}get _repeats(){return this.loop?9:1}get _viewport(){return this.renderRoot?.querySelector(".viewport")??null}get _padding(){return(this.visibleCount-1)/2*this.itemHeight}get moving(){return this._interacting}get turned(){return this._interacting&&Math.abs(this._top-this._startTop)>=this.itemHeight/2}commit(){const t=this._viewport;if(!this._interacting||!t)return;const e=!t.offsetHeight;e&&(this._touching||this._drag)?this._endInteraction():this._pick(this._target??Math.round((e?this._top:t.scrollTop)/this.itemHeight))}cancel(){this._endInteraction(),this._scrollToValue()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._scrollToValue(),"undefined"!=typeof ResizeObserver&&(this._resizeObserver??=new ResizeObserver(()=>{this.offsetHeight?this._interacting||this._scrollToValue():this.commit()}),this._resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._raf&&cancelAnimationFrame(this._raf),this._raf=void 0,this._touching=!1,this._endInteraction()}willUpdate(t){this._interacting&&(t.has("items")||t.has("loop"))&&(this._oldTop=this._viewport?.scrollTop??0)}updated(t){const e=t.has("items")||t.has("loop");e&&(this._itemEls=Array.from(this.renderRoot.querySelectorAll(".item"))),this._interacting?e&&this._keepCentered(t):(e||t.has("value"))&&(this._corrections=0,this._scrollToValue())}get _valueIndex(){const t=this.items.findIndex(t=>t.value===this.value);return t<0?-1:Math.floor(this._repeats/2)*this.items.length+t}_scrollToValue(){const t=this._valueIndex;t>=0&&this._jumpTo(t*this.itemHeight)}_jumpTo(t){const e=this._viewport;e&&(Math.abs(e.scrollTop-t)>=1&&(e.scrollTo({top:t,behavior:"instant"}),this._lastCenter=Math.round(t/this.itemHeight),!this._interacting&&this.isConnected&&this._scheduleSettle()),this._top=t,this._paint())}_keepCentered(t){const e=this._viewport,i=t.get("items")??this.items;if(!e||!i.length||!this.items.length)return;const n=this.itemHeight,o=t=>{const e=i[t%i.length].value;let n=this.items.findIndex(t=>t.value===e);return n<0&&(n=Math.min(t%i.length,this.items.length-1)),Math.floor(this._repeats/2)*this.items.length+n},a=Math.max(0,Math.round(this._oldTop/n)),s=(o(a)-a)*n;void 0!==this._target&&(this._target=o(this._target)),this._startTop+=s,this._drag&&(this._drag.top+=s),this._jumpTo(this._oldTop+s)}_endDrag(){this._drag=void 0,this._viewport?.classList.remove("dragging"),window.removeEventListener("pointermove",this._onDragMove),window.removeEventListener("pointerup",this._onDragEnd),window.removeEventListener("pointercancel",this._onDragEnd)}_snap(t){this._viewport&&(this._viewport.style.scrollSnapType=t?"":"none")}_onItemClick(t){this._dragged?this._dragged=!1:this._goTo(t)}_beginInteraction(){this._interacting||(this._interacting=!0,this._corrections=0,this._startValue=this.value,this._startTop=this._top=this._viewport?.scrollTop??0)}_endInteraction(){this._clearSettle(),this._endDrag(),this._snap(!0);const t=this._interacting;this._interacting=!1,this._dragged=!1,this._target=void 0,this._waited=!1,this._corrections=0,t&&this.dispatchEvent(new CustomEvent("wheel-rest",{bubbles:!0,composed:!0}))}_clearSettle(){window.clearTimeout(this._settleTimer),this._settleRaf&&cancelAnimationFrame(this._settleRaf),this._settleTimer=this._settleRaf=void 0}_scheduleSettle(){this._clearSettle(),this._settleTimer=window.setTimeout(()=>{document.hidden?this._settle():this._settleRaf=requestAnimationFrame(()=>this._settle())},150)}_paint(){const t=this._viewport;if(!t)return;const e=this.itemHeight,i=t.scrollTop/e,n=Math.round(i),o=Math.ceil(this.visibleCount/2)+1;n!==this._lastCenter&&-1!==this._lastCenter&&this._interacting&&this.dispatchEvent(new CustomEvent("wheel-tick",{bubbles:!0,composed:!0})),this._lastCenter=n;const a=Math.max(0,n-o-2),s=Math.min(this._itemEls.length-1,n+o+2);for(let t=a;t<=s;t++){const a=this._itemEls[t],s=a.firstElementChild,r=t-i,l=Math.abs(r);if(l>o){a.style.visibility="hidden";continue}const c=Math.max(-90,Math.min(90,21*r)),d=(Math.sin(c*Math.PI/180)*(180/Math.PI/21)-r)*e;a.style.visibility="visible",s.style.transform=`translateY(${d}px) rotateX(${-c}deg)`,s.style.opacity=String(Math.max(0,1-.3*l)),a.classList.toggle("selected",t===n)}}_settle(){if(this._clearSettle(),this._touching||this._drag)return;const t=this._viewport;if(!t||!this.items.length)return;if(!t.offsetHeight)return void this.commit();const e=this.itemHeight;if(!this._interacting){const i=this._valueIndex;return void(i<0||Math.abs(t.scrollTop-i*e)<1?this._corrections=0:this._corrections++<3&&this._scrollToValue())}if(void 0===this._target&&!this._waited&&Math.abs(t.scrollTop-this._startTop)<1)return this._waited=!0,void this._scheduleSettle();const i=this._target??Math.round(t.scrollTop/e);if(void 0===this._target&&Math.abs(t.scrollTop-i*e)>1&&this._corrections++<3)return t.scrollTo({top:i*e,behavior:"smooth"}),void this._scheduleSettle();this._pick(i)}_pick(t){const e=this.items.length;if(!e)return;const i=this.items[(t%e+e)%e],n=Math.abs(t*this.itemHeight-this._startTop)>=this.itemHeight/2&&i.value!==this._startValue&&i.value!==this.value;this._endInteraction(),n&&(this.value=i.value),this._scrollToValue(),n&&this.dispatchEvent(new CustomEvent("wheel-change",{detail:{value:i.value},bubbles:!0,composed:!0}))}_goTo(t){const e=this._viewport;e&&(this._beginInteraction(),this._target=Math.max(0,Math.min(this._itemEls.length-1,t)),this._scheduleSettle(),e.scrollTo({top:this._target*this.itemHeight,behavior:"smooth"}))}_onKeyDown(t){const e=this._viewport,i=this.items.length;if(!e||!i)return;const n=this._target??Math.round(e.scrollTop/this.itemHeight),o=n-n%i,a={ArrowUp:n-1,ArrowDown:n+1,PageUp:n-3,PageDown:n+3,Home:o,End:o+i-1}[t.key];void 0!==a&&(t.preventDefault(),this._goTo(a))}render(){const t=[];for(let e=0;e<this._repeats;e++)t.push(...this.items);const e=this._padding,i=this.items.findIndex(t=>t.value===this.value),n=this.items[i];return F`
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
        @pointerdown=${this._onPointerDown}
        @keydown=${this._onKeyDown}
      >
        <div style="height:${e}px"></div>
        ${t.map((t,e)=>F`<div class="item" @click=${()=>this._onItemClick(e)}><div class="label">${t.label}</div></div>`)}
        <div style="height:${e}px"></div>
      </div>
    `}}mt.styles=s`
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
    .viewport.dragging {
      cursor: grabbing;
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
      transform-style: preserve-3d;
    }
    .label {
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
      will-change: transform;
    }
    :host([align="end"]) .label {
      text-align: right;
    }
    :host([align="start"]) .label {
      text-align: left;
    }
  `,t([ht({attribute:!1})],mt.prototype,"items",void 0),t([ht({attribute:!1})],mt.prototype,"value",void 0),t([ht({type:Boolean})],mt.prototype,"loop",void 0),t([ht({type:Number,attribute:"item-height"})],mt.prototype,"itemHeight",void 0),t([ht({type:Number,attribute:"visible-count"})],mt.prototype,"visibleCount",void 0),t([ht({reflect:!0})],mt.prototype,"align",void 0),t([ht()],mt.prototype,"label",void 0),customElements.get("ctp-wheel-column")||customElements.define("ctp-wheel-column",mt);const ut={done:"Done",cancel:"Cancel",unavailable:"Unavailable",no_entity:"Select a date, time or date and time entity",not_found:"Entity not found",hour:"Hour",minute:"Minute",second:"Second",period:"AM/PM",entity:"Entity",name:"Name",icon:"Icon",icon_color:"Icon color",hour_format:"Hour format",minute_step:"Minute interval",show_seconds:"Show seconds",display_mode:"Display",apply_mode:"Apply value",secondary_info:"Secondary information",haptics:"Haptic feedback",hf_auto:"Automatic (user profile)",hf_12:"12 hours (AM/PM)",hf_24:"24 hours",dm_expandable:"Expandable (tap the value)",dm_inline:"Always open",am_auto:"Automatically after scrolling",am_confirm:"With Done button",si_none:"None","si_last-changed":"Last changed","si_last-updated":"Last updated",nothing_to_edit:"This entity does not hold the selected mode",day:"Day",month:"Month",year:"Year",date:"Date",time:"Time",mode:"Mode",mode_auto:"Automatic (from the entity)",mode_date:"Date",mode_time:"Time",mode_datetime:"Date and time",icon_entity:"Icon entity",icon_tap_action:"Icon tap action","ita_more-info":"Show details",ita_toggle:"Toggle / run",ita_none:"Nothing",help_icon_entity:"Optional. The icon shows the state of this entity, e.g. an automation or an input_boolean.",help_icon_tap_action:"Toggle switches the icon entity, runs scripts and scenes and presses buttons.",help_mode:"What to pick. Automatic shows everything the entity holds.",toggle_aria:"Toggle {name}",more_info_aria:"Show details of {name}",sec_picker:"Picker",sec_display:"Appearance",sec_icon:"Icon"},pt={en:ut,de:{done:"Fertig",cancel:"Abbrechen",unavailable:"Nicht verfügbar",no_entity:"Wähle eine Datums-, Zeit- oder Datum-und-Zeit-Entität",not_found:"Entität nicht gefunden",hour:"Stunde",minute:"Minute",second:"Sekunde",period:"AM/PM",entity:"Entität",name:"Name",icon:"Symbol",icon_color:"Symbolfarbe",hour_format:"Stundenformat",minute_step:"Minutenschritte",show_seconds:"Sekunden anzeigen",display_mode:"Darstellung",apply_mode:"Wert übernehmen",secondary_info:"Zusatzinformation",haptics:"Haptisches Feedback",hf_auto:"Automatisch (Benutzerprofil)",hf_12:"12 Stunden (AM/PM)",hf_24:"24 Stunden",dm_expandable:"Ausklappbar (Wert antippen)",dm_inline:"Immer geöffnet",am_auto:"Automatisch nach dem Scrollen",am_confirm:"Mit Fertig-Button",si_none:"Keine","si_last-changed":"Zuletzt geändert","si_last-updated":"Zuletzt aktualisiert",nothing_to_edit:"Diese Entität enthält den gewählten Modus nicht",day:"Tag",month:"Monat",year:"Jahr",date:"Datum",time:"Uhrzeit",mode:"Modus",mode_auto:"Automatisch (aus der Entität)",mode_date:"Datum",mode_time:"Uhrzeit",mode_datetime:"Datum und Uhrzeit",icon_entity:"Symbol-Entität",icon_tap_action:"Aktion beim Tippen auf das Symbol","ita_more-info":"Details anzeigen",ita_toggle:"Umschalten / ausführen",ita_none:"Nichts",help_icon_entity:"Optional. Das Symbol zeigt den Zustand dieser Entität, z. B. einer Automation oder eines input_boolean.",help_icon_tap_action:"Umschalten schaltet die Symbol-Entität, führt Skripte und Szenen aus und drückt Buttons.",help_mode:"Was ausgewählt wird. Automatisch zeigt alles, was die Entität enthält.",toggle_aria:"{name} umschalten",more_info_aria:"Details zu {name} anzeigen",sec_picker:"Auswahl",sec_display:"Aussehen",sec_icon:"Symbol"},fr:{done:"OK",cancel:"Annuler",unavailable:"Indisponible",no_entity:"Sélectionnez une entité de date, d'heure ou de date et heure",not_found:"Entité introuvable",hour:"Heure",minute:"Minute",second:"Seconde",period:"AM/PM",entity:"Entité",name:"Nom",icon:"Icône",icon_color:"Couleur de l'icône",hour_format:"Format de l'heure",minute_step:"Intervalle des minutes",show_seconds:"Afficher les secondes",display_mode:"Affichage",apply_mode:"Appliquer la valeur",secondary_info:"Information secondaire",haptics:"Retour haptique",hf_auto:"Automatique (profil utilisateur)",hf_12:"12 heures (AM/PM)",hf_24:"24 heures",dm_expandable:"Dépliable (toucher la valeur)",dm_inline:"Toujours ouvert",am_auto:"Automatiquement après le défilement",am_confirm:"Avec bouton OK",si_none:"Aucune","si_last-changed":"Dernière modification","si_last-updated":"Dernière mise à jour",nothing_to_edit:"Cette entité ne contient pas le mode choisi",day:"Jour",month:"Mois",year:"Année",date:"Date",time:"Heure",mode:"Mode",mode_auto:"Automatique (selon l'entité)",mode_date:"Date",mode_time:"Heure",mode_datetime:"Date et heure",icon_entity:"Entité de l'icône",icon_tap_action:"Action au toucher de l'icône","ita_more-info":"Afficher les détails",ita_toggle:"Basculer / exécuter",ita_none:"Rien",help_icon_entity:"Facultatif. L'icône affiche l'état de cette entité, par ex. une automatisation ou un input_boolean.",help_icon_tap_action:"Basculer commute l'entité de l'icône, exécute les scripts et scènes et appuie sur les boutons.",help_mode:"Ce qui est sélectionné. Automatique affiche tout ce que contient l'entité.",toggle_aria:"Basculer {name}",more_info_aria:"Afficher les détails de {name}",sec_picker:"Sélecteur",sec_display:"Apparence",sec_icon:"Icône"},es:{done:"OK",cancel:"Cancelar",unavailable:"No disponible",no_entity:"Selecciona una entidad de fecha, hora o fecha y hora",not_found:"Entidad no encontrada",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidad",name:"Nombre",icon:"Icono",icon_color:"Color del icono",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Visualización",apply_mode:"Aplicar valor",secondary_info:"Información secundaria",haptics:"Respuesta háptica",hf_auto:"Automático (perfil de usuario)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Desplegable (tocar el valor)",dm_inline:"Siempre abierto",am_auto:"Automáticamente al desplazar",am_confirm:"Con botón OK",si_none:"Ninguna","si_last-changed":"Último cambio","si_last-updated":"Última actualización",nothing_to_edit:"Esta entidad no contiene el modo seleccionado",day:"Día",month:"Mes",year:"Año",date:"Fecha",time:"Hora",mode:"Modo",mode_auto:"Automático (según la entidad)",mode_date:"Fecha",mode_time:"Hora",mode_datetime:"Fecha y hora",icon_entity:"Entidad del icono",icon_tap_action:"Acción al tocar el icono","ita_more-info":"Mostrar detalles",ita_toggle:"Alternar / ejecutar",ita_none:"Nada",help_icon_entity:"Opcional. El icono muestra el estado de esta entidad, p. ej. una automatización o un input_boolean.",help_icon_tap_action:"Alternar conmuta la entidad del icono, ejecuta scripts y escenas y pulsa botones.",help_mode:"Qué se selecciona. Automático muestra todo lo que contiene la entidad.",toggle_aria:"Alternar {name}",more_info_aria:"Mostrar detalles de {name}",sec_picker:"Selector",sec_display:"Apariencia",sec_icon:"Icono"},it:{done:"Fine",cancel:"Annulla",unavailable:"Non disponibile",no_entity:"Seleziona un'entità di data, ora o data e ora",not_found:"Entità non trovata",hour:"Ora",minute:"Minuto",second:"Secondo",period:"AM/PM",entity:"Entità",name:"Nome",icon:"Icona",icon_color:"Colore dell'icona",hour_format:"Formato ora",minute_step:"Intervallo minuti",show_seconds:"Mostra secondi",display_mode:"Visualizzazione",apply_mode:"Applica valore",secondary_info:"Informazione secondaria",haptics:"Feedback aptico",hf_auto:"Automatico (profilo utente)",hf_12:"12 ore (AM/PM)",hf_24:"24 ore",dm_expandable:"Espandibile (tocca il valore)",dm_inline:"Sempre aperto",am_auto:"Automaticamente dopo lo scorrimento",am_confirm:"Con pulsante Fine",si_none:"Nessuna","si_last-changed":"Ultima modifica","si_last-updated":"Ultimo aggiornamento",nothing_to_edit:"Questa entità non contiene la modalità selezionata",day:"Giorno",month:"Mese",year:"Anno",date:"Data",time:"Ora",mode:"Modalità",mode_auto:"Automatica (dall'entità)",mode_date:"Data",mode_time:"Ora",mode_datetime:"Data e ora",icon_entity:"Entità dell'icona",icon_tap_action:"Azione al tocco dell'icona","ita_more-info":"Mostra dettagli",ita_toggle:"Attiva/disattiva / esegui",ita_none:"Nessuna",help_icon_entity:"Facoltativo. L'icona mostra lo stato di questa entità, ad es. un'automazione o un input_boolean.",help_icon_tap_action:"Attiva/disattiva commuta l'entità dell'icona, esegue script e scene e preme i pulsanti.",help_mode:"Cosa selezionare. Automatica mostra tutto ciò che contiene l'entità.",toggle_aria:"Attiva/disattiva {name}",more_info_aria:"Mostra dettagli di {name}",sec_picker:"Selettore",sec_display:"Aspetto",sec_icon:"Icona"},nl:{done:"Gereed",cancel:"Annuleer",unavailable:"Niet beschikbaar",no_entity:"Kies een datum-, tijd- of datum-en-tijd-entiteit",not_found:"Entiteit niet gevonden",hour:"Uur",minute:"Minuut",second:"Seconde",period:"AM/PM",entity:"Entiteit",name:"Naam",icon:"Pictogram",icon_color:"Pictogramkleur",hour_format:"Uurnotatie",minute_step:"Minuteninterval",show_seconds:"Seconden tonen",display_mode:"Weergave",apply_mode:"Waarde toepassen",secondary_info:"Aanvullende informatie",haptics:"Haptische feedback",hf_auto:"Automatisch (gebruikersprofiel)",hf_12:"12 uur (AM/PM)",hf_24:"24 uur",dm_expandable:"Uitklapbaar (tik op de waarde)",dm_inline:"Altijd open",am_auto:"Automatisch na het scrollen",am_confirm:"Met Gereed-knop",si_none:"Geen","si_last-changed":"Laatst gewijzigd","si_last-updated":"Laatst bijgewerkt",nothing_to_edit:"Deze entiteit bevat de gekozen modus niet",day:"Dag",month:"Maand",year:"Jaar",date:"Datum",time:"Tijd",mode:"Modus",mode_auto:"Automatisch (uit de entiteit)",mode_date:"Datum",mode_time:"Tijd",mode_datetime:"Datum en tijd",icon_entity:"Pictogram-entiteit",icon_tap_action:"Actie bij tikken op pictogram","ita_more-info":"Details tonen",ita_toggle:"Schakelen / uitvoeren",ita_none:"Niets",help_icon_entity:"Optioneel. Het pictogram toont de status van deze entiteit, bijv. een automatisering of een input_boolean.",help_icon_tap_action:"Schakelen schakelt de pictogram-entiteit, voert scripts en scènes uit en drukt knoppen in.",help_mode:"Wat er gekozen wordt. Automatisch toont alles wat de entiteit bevat.",toggle_aria:"{name} schakelen",more_info_aria:"Details van {name} tonen",sec_picker:"Kiezer",sec_display:"Uiterlijk",sec_icon:"Pictogram"},pt:{done:"OK",cancel:"Cancelar",unavailable:"Indisponível",no_entity:"Selecione uma entidade de data, hora ou data e hora",not_found:"Entidade não encontrada",hour:"Hora",minute:"Minuto",second:"Segundo",period:"AM/PM",entity:"Entidade",name:"Nome",icon:"Ícone",icon_color:"Cor do ícone",hour_format:"Formato de hora",minute_step:"Intervalo de minutos",show_seconds:"Mostrar segundos",display_mode:"Exibição",apply_mode:"Aplicar valor",secondary_info:"Informação secundária",haptics:"Feedback háptico",hf_auto:"Automático (perfil do usuário)",hf_12:"12 horas (AM/PM)",hf_24:"24 horas",dm_expandable:"Expansível (toque no valor)",dm_inline:"Sempre aberto",am_auto:"Automaticamente após rolar",am_confirm:"Com botão OK",si_none:"Nenhuma","si_last-changed":"Última alteração","si_last-updated":"Última atualização",nothing_to_edit:"Esta entidade não contém o modo selecionado",day:"Dia",month:"Mês",year:"Ano",date:"Data",time:"Hora",mode:"Modo",mode_auto:"Automático (da entidade)",mode_date:"Data",mode_time:"Hora",mode_datetime:"Data e hora",icon_entity:"Entidade do ícone",icon_tap_action:"Ação ao tocar no ícone","ita_more-info":"Mostrar detalhes",ita_toggle:"Alternar / executar",ita_none:"Nada",help_icon_entity:"Opcional. O ícone mostra o estado desta entidade, por ex. uma automação ou um input_boolean.",help_icon_tap_action:"Alternar liga/desliga a entidade do ícone, executa scripts e cenas e pressiona botões.",help_mode:"O que é selecionado. Automático mostra tudo o que a entidade contém.",toggle_aria:"Alternar {name}",more_info_aria:"Mostrar detalhes de {name}",sec_picker:"Seletor",sec_display:"Aparência",sec_icon:"Ícone"},pl:{done:"Gotowe",cancel:"Anuluj",unavailable:"Niedostępne",no_entity:"Wybierz encję daty, godziny lub daty i godziny",not_found:"Nie znaleziono encji",hour:"Godzina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Encja",name:"Nazwa",icon:"Ikona",icon_color:"Kolor ikony",hour_format:"Format godziny",minute_step:"Krok minut",show_seconds:"Pokaż sekundy",display_mode:"Wyświetlanie",apply_mode:"Zastosuj wartość",secondary_info:"Informacja dodatkowa",haptics:"Wibracje",hf_auto:"Automatycznie (profil użytkownika)",hf_12:"12 godzin (AM/PM)",hf_24:"24 godziny",dm_expandable:"Rozwijane (dotknij wartości)",dm_inline:"Zawsze otwarte",am_auto:"Automatycznie po przewinięciu",am_confirm:"Z przyciskiem Gotowe",si_none:"Brak","si_last-changed":"Ostatnia zmiana","si_last-updated":"Ostatnia aktualizacja",nothing_to_edit:"Ta encja nie zawiera wybranego trybu",day:"Dzień",month:"Miesiąc",year:"Rok",date:"Data",time:"Godzina",mode:"Tryb",mode_auto:"Automatycznie (z encji)",mode_date:"Data",mode_time:"Godzina",mode_datetime:"Data i godzina",icon_entity:"Encja ikony",icon_tap_action:"Akcja po dotknięciu ikony","ita_more-info":"Pokaż szczegóły",ita_toggle:"Przełącz / uruchom",ita_none:"Nic",help_icon_entity:"Opcjonalnie. Ikona pokazuje stan tej encji, np. automatyzacji lub input_boolean.",help_icon_tap_action:"Przełącz przełącza encję ikony, uruchamia skrypty i sceny oraz naciska przyciski.",help_mode:"Co wybierać. Automatycznie pokazuje wszystko, co zawiera encja.",toggle_aria:"Przełącz {name}",more_info_aria:"Pokaż szczegóły: {name}",sec_picker:"Wybór",sec_display:"Wygląd",sec_icon:"Ikona"},sv:{done:"Klar",cancel:"Avbryt",unavailable:"Inte tillgänglig",no_entity:"Välj en datum-, tids- eller datum-och-tid-entitet",not_found:"Entiteten hittades inte",hour:"Timme",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Namn",icon:"Ikon",icon_color:"Ikonfärg",hour_format:"Timformat",minute_step:"Minutintervall",show_seconds:"Visa sekunder",display_mode:"Visning",apply_mode:"Tillämpa värde",secondary_info:"Sekundär information",haptics:"Haptisk återkoppling",hf_auto:"Automatiskt (användarprofil)",hf_12:"12 timmar (AM/PM)",hf_24:"24 timmar",dm_expandable:"Expanderbar (tryck på värdet)",dm_inline:"Alltid öppen",am_auto:"Automatiskt efter scrollning",am_confirm:"Med Klar-knapp",si_none:"Ingen","si_last-changed":"Senast ändrad","si_last-updated":"Senast uppdaterad",nothing_to_edit:"Denna entitet innehåller inte det valda läget",day:"Dag",month:"Månad",year:"År",date:"Datum",time:"Tid",mode:"Läge",mode_auto:"Automatiskt (från entiteten)",mode_date:"Datum",mode_time:"Tid",mode_datetime:"Datum och tid",icon_entity:"Ikonentitet",icon_tap_action:"Åtgärd vid tryck på ikonen","ita_more-info":"Visa detaljer",ita_toggle:"Växla / kör",ita_none:"Ingenting",help_icon_entity:"Valfritt. Ikonen visar tillståndet för denna entitet, t.ex. en automation eller en input_boolean.",help_icon_tap_action:"Växla slår av/på ikonentiteten, kör skript och scener och trycker på knappar.",help_mode:"Vad som väljs. Automatiskt visar allt som entiteten innehåller.",toggle_aria:"Växla {name}",more_info_aria:"Visa detaljer för {name}",sec_picker:"Väljare",sec_display:"Utseende",sec_icon:"Ikon"},da:{done:"Færdig",cancel:"Annuller",unavailable:"Ikke tilgængelig",no_entity:"Vælg en dato-, tids- eller dato-og-tid-enhed",not_found:"Enheden blev ikke fundet",hour:"Time",minute:"Minut",second:"Sekund",period:"AM/PM",entity:"Enhed",name:"Navn",icon:"Ikon",icon_color:"Ikonfarve",hour_format:"Timeformat",minute_step:"Minutinterval",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Anvend værdi",secondary_info:"Sekundær information",haptics:"Haptisk feedback",hf_auto:"Automatisk (brugerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Udfoldelig (tryk på værdien)",dm_inline:"Altid åben",am_auto:"Automatisk efter rulning",am_confirm:"Med Færdig-knap",si_none:"Ingen","si_last-changed":"Senest ændret","si_last-updated":"Senest opdateret",nothing_to_edit:"Denne enhed indeholder ikke den valgte tilstand",day:"Dag",month:"Måned",year:"År",date:"Dato",time:"Tid",mode:"Tilstand",mode_auto:"Automatisk (fra enheden)",mode_date:"Dato",mode_time:"Tid",mode_datetime:"Dato og tid",icon_entity:"Ikonenhed",icon_tap_action:"Handling ved tryk på ikonet","ita_more-info":"Vis detaljer",ita_toggle:"Skift / kør",ita_none:"Intet",help_icon_entity:"Valgfrit. Ikonet viser tilstanden for denne enhed, f.eks. en automatisering eller en input_boolean.",help_icon_tap_action:"Skift tænder/slukker ikonenheden, kører scripts og scener og trykker på knapper.",help_mode:"Hvad der vælges. Automatisk viser alt, hvad enheden indeholder.",toggle_aria:"Skift {name}",more_info_aria:"Vis detaljer for {name}",sec_picker:"Vælger",sec_display:"Udseende",sec_icon:"Ikon"},nb:{done:"Ferdig",cancel:"Avbryt",unavailable:"Utilgjengelig",no_entity:"Velg en dato-, tids- eller dato-og-tid-entitet",not_found:"Fant ikke entiteten",hour:"Time",minute:"Minutt",second:"Sekund",period:"AM/PM",entity:"Entitet",name:"Navn",icon:"Ikon",icon_color:"Ikonfarge",hour_format:"Timeformat",minute_step:"Minuttintervall",show_seconds:"Vis sekunder",display_mode:"Visning",apply_mode:"Bruk verdi",secondary_info:"Sekundær informasjon",haptics:"Haptisk tilbakemelding",hf_auto:"Automatisk (brukerprofil)",hf_12:"12 timer (AM/PM)",hf_24:"24 timer",dm_expandable:"Utvidbar (trykk på verdien)",dm_inline:"Alltid åpen",am_auto:"Automatisk etter rulling",am_confirm:"Med Ferdig-knapp",si_none:"Ingen","si_last-changed":"Sist endret","si_last-updated":"Sist oppdatert",nothing_to_edit:"Denne entiteten inneholder ikke valgt modus",day:"Dag",month:"Måned",year:"År",date:"Dato",time:"Tid",mode:"Modus",mode_auto:"Automatisk (fra entiteten)",mode_date:"Dato",mode_time:"Tid",mode_datetime:"Dato og tid",icon_entity:"Ikonentitet",icon_tap_action:"Handling ved trykk på ikonet","ita_more-info":"Vis detaljer",ita_toggle:"Veksle / kjør",ita_none:"Ingenting",help_icon_entity:"Valgfritt. Ikonet viser tilstanden til denne entiteten, f.eks. en automasjon eller en input_boolean.",help_icon_tap_action:"Veksle slår ikonentiteten av/på, kjører skript og scener og trykker på knapper.",help_mode:"Hva som velges. Automatisk viser alt entiteten inneholder.",toggle_aria:"Veksle {name}",more_info_aria:"Vis detaljer for {name}",sec_picker:"Velger",sec_display:"Utseende",sec_icon:"Ikon"},fi:{done:"Valmis",cancel:"Kumoa",unavailable:"Ei saatavilla",no_entity:"Valitse päivämäärä-, aika- tai päivämäärä ja aika -entiteetti",not_found:"Entiteettiä ei löytynyt",hour:"Tunti",minute:"Minuutti",second:"Sekunti",period:"AM/PM",entity:"Entiteetti",name:"Nimi",icon:"Kuvake",icon_color:"Kuvakkeen väri",hour_format:"Tuntimuoto",minute_step:"Minuuttiväli",show_seconds:"Näytä sekunnit",display_mode:"Näkymä",apply_mode:"Arvon käyttöönotto",secondary_info:"Lisätieto",haptics:"Haptinen palaute",hf_auto:"Automaattinen (käyttäjäprofiili)",hf_12:"12 tuntia (AM/PM)",hf_24:"24 tuntia",dm_expandable:"Laajennettava (napauta arvoa)",dm_inline:"Aina auki",am_auto:"Automaattisesti vierityksen jälkeen",am_confirm:"Valmis-painikkeella",si_none:"Ei mitään","si_last-changed":"Viimeksi muutettu","si_last-updated":"Viimeksi päivitetty",nothing_to_edit:"Tämä entiteetti ei sisällä valittua tilaa",day:"Päivä",month:"Kuukausi",year:"Vuosi",date:"Päivämäärä",time:"Aika",mode:"Tila",mode_auto:"Automaattinen (entiteetin mukaan)",mode_date:"Päivämäärä",mode_time:"Aika",mode_datetime:"Päivämäärä ja aika",icon_entity:"Kuvakkeen entiteetti",icon_tap_action:"Toiminto kuvaketta napautettaessa","ita_more-info":"Näytä tiedot",ita_toggle:"Vaihda / suorita",ita_none:"Ei mitään",help_icon_entity:"Valinnainen. Kuvake näyttää tämän entiteetin tilan, esim. automaation tai input_booleanin.",help_icon_tap_action:"Vaihda kytkee kuvakkeen entiteetin, suorittaa skriptit ja tilanteet ja painaa painikkeita.",help_mode:"Mitä valitaan. Automaattinen näyttää kaiken, mitä entiteetti sisältää.",toggle_aria:"Vaihda {name}",more_info_aria:"Näytä tiedot: {name}",sec_picker:"Valitsin",sec_display:"Ulkoasu",sec_icon:"Kuvake"},cs:{done:"Hotovo",cancel:"Zrušit",unavailable:"Nedostupné",no_entity:"Vyberte entitu data, času nebo data a času",not_found:"Entita nenalezena",hour:"Hodina",minute:"Minuta",second:"Sekunda",period:"AM/PM",entity:"Entita",name:"Název",icon:"Ikona",icon_color:"Barva ikony",hour_format:"Formát hodin",minute_step:"Krok minut",show_seconds:"Zobrazit sekundy",display_mode:"Zobrazení",apply_mode:"Použití hodnoty",secondary_info:"Doplňující informace",haptics:"Haptická odezva",hf_auto:"Automaticky (uživatelský profil)",hf_12:"12 hodin (AM/PM)",hf_24:"24 hodin",dm_expandable:"Rozbalovací (klepněte na hodnotu)",dm_inline:"Vždy otevřené",am_auto:"Automaticky po posunutí",am_confirm:"S tlačítkem Hotovo",si_none:"Žádné","si_last-changed":"Naposledy změněno","si_last-updated":"Naposledy aktualizováno",nothing_to_edit:"Tato entita neobsahuje zvolený režim",day:"Den",month:"Měsíc",year:"Rok",date:"Datum",time:"Čas",mode:"Režim",mode_auto:"Automaticky (podle entity)",mode_date:"Datum",mode_time:"Čas",mode_datetime:"Datum a čas",icon_entity:"Entita ikony",icon_tap_action:"Akce po klepnutí na ikonu","ita_more-info":"Zobrazit podrobnosti",ita_toggle:"Přepnout / spustit",ita_none:"Nic",help_icon_entity:"Volitelné. Ikona zobrazuje stav této entity, např. automatizace nebo input_boolean.",help_icon_tap_action:"Přepnout přepíná entitu ikony, spouští skripty a scény a stiskne tlačítka.",help_mode:"Co se vybírá. Automaticky zobrazí vše, co entita obsahuje.",toggle_aria:"Přepnout {name}",more_info_aria:"Zobrazit podrobnosti: {name}",sec_picker:"Výběr",sec_display:"Vzhled",sec_icon:"Ikona"},ru:{done:"Готово",cancel:"Отменить",unavailable:"Недоступно",no_entity:"Выберите объект даты, времени или даты и времени",not_found:"Объект не найден",hour:"Час",minute:"Минута",second:"Секунда",period:"AM/PM",entity:"Объект",name:"Название",icon:"Значок",icon_color:"Цвет значка",hour_format:"Формат часов",minute_step:"Шаг минут",show_seconds:"Показывать секунды",display_mode:"Отображение",apply_mode:"Применение значения",secondary_info:"Дополнительная информация",haptics:"Тактильный отклик",hf_auto:"Автоматически (профиль пользователя)",hf_12:"12 часов (AM/PM)",hf_24:"24 часа",dm_expandable:"Раскрывающийся (нажмите на значение)",dm_inline:"Всегда открыт",am_auto:"Автоматически после прокрутки",am_confirm:"С кнопкой «Готово»",si_none:"Нет","si_last-changed":"Последнее изменение","si_last-updated":"Последнее обновление",nothing_to_edit:"Этот объект не содержит выбранный режим",day:"День",month:"Месяц",year:"Год",date:"Дата",time:"Время",mode:"Режим",mode_auto:"Автоматически (по объекту)",mode_date:"Дата",mode_time:"Время",mode_datetime:"Дата и время",icon_entity:"Объект значка",icon_tap_action:"Действие при нажатии на значок","ita_more-info":"Показать подробности",ita_toggle:"Переключить / запустить",ita_none:"Ничего",help_icon_entity:"Необязательно. Значок показывает состояние этого объекта, например автоматизации или input_boolean.",help_icon_tap_action:"«Переключить» переключает объект значка, запускает скрипты и сцены и нажимает кнопки.",help_mode:"Что выбирается. «Автоматически» показывает всё, что содержит объект.",toggle_aria:"Переключить {name}",more_info_aria:"Подробности: {name}",sec_picker:"Выбор",sec_display:"Внешний вид",sec_icon:"Значок"},uk:{done:"Готово",cancel:"Скасувати",unavailable:"Недоступно",no_entity:"Виберіть сутність дати, часу або дати й часу",not_found:"Сутність не знайдено",hour:"Година",minute:"Хвилина",second:"Секунда",period:"AM/PM",entity:"Сутність",name:"Назва",icon:"Іконка",icon_color:"Колір іконки",hour_format:"Формат годин",minute_step:"Крок хвилин",show_seconds:"Показувати секунди",display_mode:"Відображення",apply_mode:"Застосування значення",secondary_info:"Додаткова інформація",haptics:"Тактильний відгук",hf_auto:"Автоматично (профіль користувача)",hf_12:"12 годин (AM/PM)",hf_24:"24 години",dm_expandable:"Розгортається (торкніться значення)",dm_inline:"Завжди відкрито",am_auto:"Автоматично після прокручування",am_confirm:"З кнопкою «Готово»",si_none:"Немає","si_last-changed":"Остання зміна","si_last-updated":"Останнє оновлення",nothing_to_edit:"Ця сутність не містить вибраного режиму",day:"День",month:"Місяць",year:"Рік",date:"Дата",time:"Час",mode:"Режим",mode_auto:"Автоматично (за сутністю)",mode_date:"Дата",mode_time:"Час",mode_datetime:"Дата й час",icon_entity:"Сутність іконки",icon_tap_action:"Дія при натисканні на іконку","ita_more-info":"Показати подробиці",ita_toggle:"Перемкнути / запустити",ita_none:"Нічого",help_icon_entity:"Необов'язково. Іконка показує стан цієї сутності, наприклад автоматизації або input_boolean.",help_icon_tap_action:"«Перемкнути» перемикає сутність іконки, запускає скрипти й сцени та натискає кнопки.",help_mode:"Що вибирається. «Автоматично» показує все, що містить сутність.",toggle_aria:"Перемкнути {name}",more_info_aria:"Подробиці: {name}",sec_picker:"Вибір",sec_display:"Вигляд",sec_icon:"Іконка"},ja:{done:"完了",cancel:"キャンセル",unavailable:"利用不可",no_entity:"日付、時刻、または日時のエンティティを選択してください",not_found:"エンティティが見つかりません",hour:"時",minute:"分",second:"秒",period:"午前/午後",entity:"エンティティ",name:"名前",icon:"アイコン",icon_color:"アイコンの色",hour_format:"時刻の形式",minute_step:"分の間隔",show_seconds:"秒を表示",display_mode:"表示",apply_mode:"値の適用",secondary_info:"補足情報",haptics:"触覚フィードバック",hf_auto:"自動(ユーザープロフィール)",hf_12:"12時間制(午前/午後)",hf_24:"24時間制",dm_expandable:"展開式(値をタップ)",dm_inline:"常に表示",am_auto:"スクロール後に自動",am_confirm:"完了ボタンで確定",si_none:"なし","si_last-changed":"最終変更","si_last-updated":"最終更新",nothing_to_edit:"このエンティティには選択したモードがありません",day:"日",month:"月",year:"年",date:"日付",time:"時刻",mode:"モード",mode_auto:"自動(エンティティに合わせる)",mode_date:"日付",mode_time:"時刻",mode_datetime:"日付と時刻",icon_entity:"アイコンのエンティティ",icon_tap_action:"アイコンをタップしたときの動作","ita_more-info":"詳細を表示",ita_toggle:"切り替え / 実行",ita_none:"なし",help_icon_entity:"任意。アイコンにこのエンティティ(オートメーションや input_boolean など)の状態を表示します。",help_icon_tap_action:"切り替えはアイコンのエンティティをオン/オフし、スクリプトとシーンを実行し、ボタンを押します。",help_mode:"選択する内容。自動ではエンティティが持つすべてを表示します。",toggle_aria:"{name}を切り替え",more_info_aria:"{name}の詳細を表示",sec_picker:"ピッカー",sec_display:"外観",sec_icon:"アイコン"},"zh-Hans":{done:"完成",cancel:"取消",unavailable:"不可用",no_entity:"请选择日期、时间或日期时间实体",not_found:"未找到实体",hour:"时",minute:"分",second:"秒",period:"上午/下午",entity:"实体",name:"名称",icon:"图标",icon_color:"图标颜色",hour_format:"小时制",minute_step:"分钟间隔",show_seconds:"显示秒",display_mode:"显示方式",apply_mode:"应用值",secondary_info:"附加信息",haptics:"触感反馈",hf_auto:"自动(用户配置)",hf_12:"12 小时制(上午/下午)",hf_24:"24 小时制",dm_expandable:"可展开(点击数值)",dm_inline:"始终展开",am_auto:"滚动后自动应用",am_confirm:"使用完成按钮",si_none:"无","si_last-changed":"最后更改","si_last-updated":"最后更新",nothing_to_edit:"此实体不包含所选模式",day:"日",month:"月",year:"年",date:"日期",time:"时间",mode:"模式",mode_auto:"自动(按实体)",mode_date:"日期",mode_time:"时间",mode_datetime:"日期和时间",icon_entity:"图标实体",icon_tap_action:"点击图标时的操作","ita_more-info":"显示详情",ita_toggle:"切换 / 运行",ita_none:"无",help_icon_entity:"可选。图标显示此实体的状态,例如自动化或 input_boolean。",help_icon_tap_action:"切换会开关图标实体,运行脚本和场景,并按下按钮。",help_mode:"要选择的内容。自动会显示实体包含的全部内容。",toggle_aria:"切换{name}",more_info_aria:"显示{name}的详情",sec_picker:"选择器",sec_display:"外观",sec_icon:"图标"},"zh-Hant":{done:"完成",cancel:"取消",unavailable:"無法使用",no_entity:"請選擇日期、時間或日期時間實體",not_found:"找不到實體",hour:"時",minute:"分",second:"秒",period:"上午/下午",entity:"實體",name:"名稱",icon:"圖示",icon_color:"圖示顏色",hour_format:"小時制",minute_step:"分鐘間隔",show_seconds:"顯示秒",display_mode:"顯示方式",apply_mode:"套用數值",secondary_info:"附加資訊",haptics:"觸覺回饋",hf_auto:"自動(使用者設定)",hf_12:"12 小時制(上午/下午)",hf_24:"24 小時制",dm_expandable:"可展開(點擊數值)",dm_inline:"始終展開",am_auto:"捲動後自動套用",am_confirm:"使用完成按鈕",si_none:"無","si_last-changed":"最後變更","si_last-updated":"最後更新",nothing_to_edit:"此實體不包含所選模式",day:"日",month:"月",year:"年",date:"日期",time:"時間",mode:"模式",mode_auto:"自動(依實體)",mode_date:"日期",mode_time:"時間",mode_datetime:"日期和時間",icon_entity:"圖示實體",icon_tap_action:"點擊圖示時的動作","ita_more-info":"顯示詳細資訊",ita_toggle:"切換 / 執行",ita_none:"無",help_icon_entity:"選填。圖示會顯示此實體的狀態,例如自動化或 input_boolean。",help_icon_tap_action:"切換會開關圖示實體,執行腳本和場景,並按下按鈕。",help_mode:"要選擇的內容。自動會顯示實體包含的全部內容。",toggle_aria:"切換{name}",more_info_aria:"顯示{name}的詳細資訊",sec_picker:"選擇器",sec_display:"外觀",sec_icon:"圖示"}},ft=["input_datetime","time","date","datetime"],gt=["automation","button","cover","fan","humidifier","input_boolean","input_button","light","media_player","scene","script","siren","switch","valve"],yt=["unavailable","unknown"],vt=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function bt(t){return t.split(".")[0]}function wt(t){return!t||!t.state||yt.includes(t.state)}function kt(t){switch(bt(t.entity_id)){case"date":return["date"];case"time":return["time"];case"datetime":return["date","time"];default:{const e=[];return t.attributes.has_date&&e.push("date"),t.attributes.has_time&&e.push("time"),e}}}function At(t,e){const i=kt(t);return e&&"auto"!==e&&"datetime"!==e&&i.includes(e)?[e]:i}const $t=t=>String(t).padStart(2,"0");function Mt(t,e){if(!t||wt(t))return null;const{state:i,attributes:n}=t,o=bt(t.entity_id);if("datetime"===o){const t=new Date(i);if(isNaN(t.getTime()))return null;const n=function(t,e){const i=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(t),n=t=>Number(i.find(e=>e.type===t)?.value??0);return{y:n("year"),mo:n("month"),d:n("day"),h:n("hour")%24,m:n("minute"),s:n("second")}}(t,function(t){return t?.config?.time_zone||void 0}(e));return{date:{y:n.y,mo:n.mo,d:n.d},time:{h:n.h,m:n.m,s:n.s}}}let a=null,s=null;if(void 0!==n.year&&void 0!==n.month&&void 0!==n.day)a={y:Number(n.year),mo:Number(n.month),d:Number(n.day)};else{const t=i.match(/^(\d{4})-(\d{2})-(\d{2})/);t&&(a={y:Number(t[1]),mo:Number(t[2]),d:Number(t[3])})}if(void 0!==n.hour&&void 0!==n.minute)s={h:Number(n.hour),m:Number(n.minute),s:Number(n.second??0)};else{const t=i.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);t&&(s={h:Number(t[1]),m:Number(t[2]),s:Number(t[3]??0)})}return"date"===o&&(s=null),"time"===o&&(a=null),a||s?{date:a,time:s}:null}function xt(t){return`${t.y}-${$t(t.mo)}-${$t(t.d)}`}function St(t){return`${$t(t.h)}:${$t(t.m)}:${$t(t.s)}`}function Et(t,e,i){if("date"===t){const[t,n]=[e?.date,i?.date];return!!t&&!!n&&t.y===n.y&&t.mo===n.mo&&t.d===n.d}const[n,o]=[e?.time,i?.time];return!!n&&!!o&&n.h===o.h&&n.m===o.m&&n.s===o.s}function zt(t,e){return new Date(t,e,0).getDate()}function Tt(t){return t?.locale?.language||t?.language||"undefined"!=typeof document&&document.documentElement.lang||navigator.language||"en"}function Dt(t,e){return t.charAt(0).toLocaleUpperCase(Tt(e))+t.slice(1)}function Ct(t,e,i={}){const n=function(t){if(pt[t])return t;const e=t.toLowerCase();if("zh-cn"===e||"zh-sg"===e||"zh"===e||"zh-hans"===e)return"zh-Hans";if("zh-tw"===e||"zh-hk"===e||"zh-mo"===e||"zh-hant"===e)return"zh-Hant";if("no"===e||"nn"===e)return"nb";const i=e.split("-")[0];return"zh"!==i&&pt[i]?i:void 0}(Tt(t));return(n&&pt[n][e]||ut[e]||e).replace(/\{(\w+)\}/g,(t,e)=>i[e]??"")}const Pt={mode:"help_mode",icon_entity:"help_icon_entity",icon_tap_action:"help_icon_tap_action"};function jt(t,e){const i=e?t?.states[e]:void 0;return i?kt(i):["date","time"]}const It={mode:"auto",hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0},Ht=["hour_format","minute_step","show_seconds"],Ot="cupertino-date-time-picker-card-editor";class Nt extends rt{constructor(){super(...arguments),this._ready=!!customElements.get("ha-form")}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),this._ready||async function(){if(customElements.get("ha-form"))return;const t=await(window.loadCardHelpers?.()),e=t?.createCardElement?.({type:"entities",entities:[]});await(e?.constructor?.getConfigElement?.())}().then(()=>customElements.whenDefined("ha-form")).then(()=>this._ready=!0)}_valueChanged(t){t.stopPropagation();const e=function(t,e){const i={...e};for(const t of Object.keys(i))""!==i[t]&&void 0!==i[t]&&null!==i[t]||delete i[t];(jt(t,i.entity).length<2||"datetime"===i.mode)&&delete i.mode;const n=i.entity?t?.states[i.entity]:void 0;if(n&&!At(n,i.mode).includes("time"))for(const t of Ht)delete i[t];for(const[t,e]of Object.entries(It))i[t]===e&&delete i[t];return i}(this.hass,{...this._config,...t.detail.value});this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config||!this._ready)return q;const t=function(t,e){const i=e=>Ct(t,e),n=(t,e,n)=>({name:t,selector:{select:{mode:"dropdown",options:n.map(t=>({value:t,label:i(`${e}_${t}`)}))}}}),o=jt(t,e.entity),a=e.entity?t?.states[e.entity]:void 0,s=(a?At(a,e.mode):o).includes("time"),r=[];return o.length>1&&r.push(n("mode","mode",["auto","date","time"])),s?r.push({type:"grid",name:"",schema:[n("hour_format","hf",["auto","24","12"]),{name:"minute_step",selector:{number:{min:1,max:30,step:1,mode:"box"}}}]},{type:"grid",name:"",schema:[n("apply_mode","am",["auto","confirm"]),{name:"show_seconds",selector:{boolean:{}}}]}):r.push(n("apply_mode","am",["auto","confirm"])),{schema:[{name:"entity",required:!0,selector:{entity:{filter:{domain:ft}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{type:"expandable",name:"",flatten:!0,title:i("sec_picker"),icon:"mdi:calendar-clock",schema:r},{type:"expandable",name:"",flatten:!0,title:i("sec_display"),icon:"mdi:palette-outline",schema:[{name:"icon_color",selector:{ui_color:{default_color:"blue"}}},{type:"grid",name:"",schema:[n("display_mode","dm",["expandable","inline"]),n("secondary_info","si",["none","last-changed","last-updated"])]},{name:"haptics",selector:{boolean:{}}}]},{type:"expandable",name:"",flatten:!0,title:i("sec_icon"),icon:"mdi:gesture-tap",schema:[{name:"icon_entity",selector:{entity:{filter:{domain:gt}}}},n("icon_tap_action","ita",["more-info","toggle","none"])]}],computeLabel:t=>i(t.name),computeHelper:t=>Pt[t.name]?i(Pt[t.name]):void 0}}(this.hass,this._config),e={...It,...this._config};return F`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${t.schema}
        .computeLabel=${t.computeLabel}
        .computeHelper=${t.computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}}t([ht({attribute:!1})],Nt.prototype,"hass",void 0),t([_t()],Nt.prototype,"_config",void 0),t([_t()],Nt.prototype,"_ready",void 0),customElements.get(Ot)||customElements.define(Ot,Nt);const Ut="cupertino-date-time-picker-card",Vt="cupertino-time-picker-card",Rt=t=>String(t).padStart(2,"0");function Lt(t,e){const i=t.states[e];return!!i&&ft.includes(bt(e))&&At(i,"auto").length>0}class Ft extends rt{constructor(){super(...arguments),this._open=null,this._draft=null,this._narrow=!1,this._base=null,this._sent=[],this._years=null,this._memo=new Map,this._onVisibilityChange=()=>{document.hidden&&(this._commitWheels(),this._flush())}}static getConfigElement(){return document.createElement(Ot)}static getStubConfig(t,e=[],i=[]){return{entity:[...e,...i,...Object.keys(t.states)].find(e=>Lt(t,e))??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(t.entity&&!ft.includes(bt(t.entity)))throw new Error(`Unsupported entity: ${t.entity}. Use one of: ${ft.join(", ")}`);this._config={mode:"auto",hour_format:"auto",minute_step:1,show_seconds:!1,display_mode:"expandable",apply_mode:"auto",secondary_info:"none",haptics:!0,...t},this._open=null,this._years=null,this._clearDraft();for(const t of this._wheels)t.cancel()}getCardSize(){return this._open?5:1}getGridOptions(){return{columns:this._parts.includes("date")||!this._stateObj?12:6,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof ResizeObserver&&(this._resizeObserver??=new ResizeObserver(t=>{const e=t[0]?.contentRect.width??0;e>0&&(this._narrow=e<330)}),this._resizeObserver.observe(this)),document.addEventListener("visibilitychange",this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),document.removeEventListener("visibilitychange",this._onVisibilityChange),this._commitWheels(),this._flush()}get _stateObj(){return this._config?.entity?this.hass?.states[this._config.entity]:void 0}get _iconStateObj(){const t=this._config?.icon_entity;return t?this.hass?.states[t]:this._stateObj}get _parts(){const t=this._stateObj;return t?At(t,this._config?.mode):[]}get _inline(){return"inline"===this._config?.display_mode}get _twelveHour(){return function(t,e){if("12"===String(t))return!0;if("24"===String(t))return!1;const i=e?.locale?.time_format;if("12"===i)return!0;if("24"===i)return!1;const n="system"===i?void 0:Tt(e);try{const t=new Intl.DateTimeFormat(n,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}catch{return!1}}(this._config?.hour_format,this.hass)}get _minuteStep(){const t=Number(this._config?.minute_step)||1;return Math.min(30,Math.max(1,Math.round(t)))}get _value(){const t=Mt(this._stateObj,this.hass);if(!t)return null;const e=t.time?{h:t.time.h,m:(i=t.time.m,n=this._minuteStep,o=60,Math.min(Math.round(i/n),Math.ceil(o/n)-1)*n),s:this._config?.show_seconds?t.time.s:0}:null;var i,n,o;return{date:this._draft?.date??t.date,time:this._draft?.time??e}}_error(){return this._config?.entity?this._stateObj?this._parts.length?null:Ct(this.hass,"nothing_to_edit"):`${Ct(this.hass,"not_found")}: ${this._config.entity}`:Ct(this.hass,"no_entity")}willUpdate(t){t.has("hass")&&this._syncDraft();const e=this._parts;!this._inline||!e.length||this._open&&e.includes(this._open)||(this._open=e[0]),this._open&&!e.includes(this._open)&&(this._open=null)}updated(t){t.has("hass")&&this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),t.has("_narrow")&&this.toggleAttribute("narrow",this._narrow)}_picked(t=this._draft){return["date","time"].filter(e=>!!t?.[e])}get _waiting(){return!!this._draft&&this._sent[this._sent.length-1]===this._draft}_clearDraft(){this._draft=null,this._base=null,this._sent=[],window.clearTimeout(this._applyTimer),window.clearTimeout(this._pendingTimer),this._applyTimer=this._pendingTimer=void 0}_syncDraft(){if(!this._draft)return;const t=Mt(this._stateObj,this.hass),e=this._waiting;let i=this._draft;for(const e of this._picked())Et(e,t,this._base)||(this._sent.some(i=>Et(e,t,i))?this._base={...this._base,[e]:t[e]}:i={...i,[e]:null});const n=i!==this._draft;e&&this._picked().every(e=>Et(e,t,i))||n&&(e||!this._picked(i).length)?this._clearDraft():n&&(this._draft=i)}get _wheels(){return Array.from(this.renderRoot?.querySelectorAll("ctp-wheel-column")??[])}_commitWheels(){for(const t of this._wheels)t.commit()}_scheduleApply(){window.clearTimeout(this._applyTimer),this._applyTimer=window.setTimeout(()=>{this._wheels.some(t=>t.moving)?this._scheduleApply():this._apply()},900)}_flush(){void 0!==this._applyTimer&&this._apply()}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_haptic(t){!1!==this._config?.haptics&&this._fire("haptic",t)}_togglePart(t){if(wt(this._stateObj))return;const e=!this._inline&&this._open===t&&"confirm"===this._config?.apply_mode;e||null===this._open||this._commitWheels(),this._inline?this._open=t:this._open===t?e?this._cancel():this._open=null:this._open=t,this._haptic("light")}async _iconAction(){const t=this._config;if(!t||!this.hass)return;const e=t.icon_entity||t.entity;let i=t.icon_tap_action??(t.icon_entity?"toggle":"more-info");if("toggle"!==i||t.icon_entity||(i="more-info"),"none"===i||!e)return;if("more-info"===i)return void this._fire("hass-more-info",{entityId:e});const n=bt(e),[o,a]=["button","input_button"].includes(n)?[n,"press"]:["scene","script"].includes(n)?[n,"turn_on"]:["homeassistant","toggle"];this._haptic("light");try{await this.hass.callService(o,a,{entity_id:e})}catch(t){this._fire("hass-notification",{message:String(t?.message??t)})}}_onWheelTick(){this._haptic("selection"),this.requestUpdate()}_onWheelChange(t,e,i){const n=this._value,o=Mt(this._stateObj,this.hass);if(!n||!o)return;const a={date:this._draft?.date??null,time:this._draft?.time??null};if("time"===t&&n.time){const t=a.time={...n.time},o=t.h>=12;"period"===e?("pm"!==i||o||(t.h+=12),"am"===i&&o&&(t.h-=12)):"h"===e&&this._twelveHour?t.h=Number(i)%12+(o?12:0):t[e]=Number(i)}else if("date"===t&&n.date){const t=a.date={...n.date};t[e]=Number(i),t.d=Math.min(t.d,zt(t.y,t.mo))}this._base={date:this._draft?.date?this._base.date:o.date,time:this._draft?.time?this._base.time:o.time},this._draft=a,"confirm"!==this._config?.apply_mode&&this._scheduleApply()}async _apply(){window.clearTimeout(this._applyTimer),this._applyTimer=void 0;const t=this._draft;if(!t||this._waiting)return;const e=this._stateObj,i=Mt(e,this.hass),n=this._picked();if(!i||!e||!this.hass||n.every(e=>Et(e,i,t)))return void this._clearDraft();const o=function(t,e,i){const n=t.entity_id,o=bt(n);switch(o){case"time":return{domain:o,service:"set_value",data:{entity_id:n,time:St(e.time)}};case"date":return{domain:o,service:"set_value",data:{entity_id:n,date:xt(e.date)}};case"datetime":return{domain:o,service:"set_value",data:{entity_id:n,datetime:`${xt(e.date)} ${St(e.time)}`}};default:{const t={entity_id:n};return i.includes("date")&&e.date&&(t.date=xt(e.date)),i.includes("time")&&e.time&&(t.time=St(e.time)),{domain:"input_datetime",service:"set_datetime",data:t}}}}(e,{date:t.date??i.date,time:t.time??i.time},n);this._sent=[...this._sent,t],window.clearTimeout(this._pendingTimer),this._pendingTimer=window.setTimeout(()=>{this._waiting?this._clearDraft():this._sent=[]},5e3);try{await this.hass.callService(o.domain,o.service,o.data),this._haptic("success")}catch(e){this._draft===t?this._clearDraft():this._sent=this._sent.filter(e=>e!==t),this._fire("hass-notification",{message:String(e?.message??e)})}}_confirm(){this._commitWheels(),this._apply(),this._inline||(this._open=null)}_cancel(){this._clearDraft();for(const t of this._wheels)t.cancel();this._inline||(this._open=null)}_items(t,e){let i=this._memo.get(t);return i||(i=e(),this._memo.set(t,i)),i}_wheel(t,e,i,n,o){return F`<ctp-wheel-column
      class=${o.wide?"wide":""}
      align=${o.align??"center"}
      .label=${o.label}
      .loop=${!!o.loop&&i.length>5}
      .items=${i}
      .value=${n}
      @wheel-change=${i=>this._onWheelChange(t,e,i.detail.value)}
    ></ctp-wheel-column>`}_timeWheels(t){const e=this._twelveHour,i=this._minuteStep,n=!!this._config?.show_seconds,o=t=>Ct(this.hass,t),a=e?this._items("h12",()=>Array.from({length:12},(t,e)=>({value:e||12,label:String(e||12)}))):this._items("h24",()=>Array.from({length:24},(t,e)=>({value:e,label:Rt(e)}))),s=this._items(`m${i}`,()=>Array.from({length:Math.ceil(60/i)},(t,e)=>({value:e*i,label:Rt(e*i)}))),[r,l]=function(t){const e=e=>{try{const i=new Intl.DateTimeFormat(Tt(t),{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,e));return i.find(t=>"dayPeriod"===t.type)?.value}catch{return}};return[e(9)||"AM",e(21)||"PM"]}(this.hass);return F`
      ${this._wheel("time","h",a,e?t.h%12||12:t.h,{loop:!0,align:"end",label:o("hour")})}
      ${this._wheel("time","m",s,t.m,{loop:!0,align:n||e?"center":"start",label:o("minute")})}
      ${n?this._wheel("time","s",this._items("s",()=>Array.from({length:60},(t,e)=>({value:e,label:Rt(e)}))),t.s,{loop:!0,align:e?"center":"start",label:o("second")}):q}
      ${e?this._wheel("time","period",this._items(`period-${r}-${l}`,()=>[{value:"am",label:r},{value:"pm",label:l}]),t.h>=12?"pm":"am",{align:"start",label:o("period")}):q}
    `}_dateWheels(t){const e=this.hass?.locale?.language??this.hass?.language??"",i=(new Date).getFullYear(),[n,o]=this._years??[i-10,i+10],[a,s]=this._years=[Math.min(n,t.y),Math.max(o,t.y)],r=zt(t.y,t.mo),l=this._narrow?"short":"long",c={day:()=>this._wheel("date","d",this._items(`d${r}`,()=>Array.from({length:r},(t,e)=>({value:e+1,label:String(e+1)}))),t.d,{loop:!0,label:Ct(this.hass,"day")}),month:()=>this._wheel("date","mo",this._items(`mo-${e}-${l}`,()=>function(t,e="long"){const i=new Intl.DateTimeFormat(Tt(t),{month:e});return Array.from({length:12},(e,n)=>{const o=i.format(new Date(2e3,n,1));return o.charAt(0).toLocaleUpperCase(Tt(t))+o.slice(1)})}(this.hass,l).map((t,e)=>({value:e+1,label:t}))),t.mo,{loop:!0,label:Ct(this.hass,"month"),wide:!0}),year:()=>this._wheel("date","y",this._items(`y${a}-${s}`,()=>Array.from({length:s-a+1},(t,e)=>({value:a+e,label:String(a+e)}))),t.y,{label:Ct(this.hass,"year")})};return function(t){try{const e=new Intl.DateTimeFormat(Tt(t),{day:"numeric",month:"long",year:"numeric"}).formatToParts(new Date(2e3,11,24)).map(t=>t.type).filter(t=>"day"===t||"month"===t||"year"===t);return 3===e.length?e:["day","month","year"]}catch{return["day","month","year"]}}(this.hass).map(t=>c[t]())}_secondary(){const t=this._config?.secondary_info,e=this._stateObj;if(!e||!t||"none"===t)return q;const i="last-updated"===t?e.last_updated:e.last_changed;return F`<span class="secondary">${function(t,e){const i=(new Date(t).getTime()-Date.now())/1e3;if(isNaN(i))return"";const n=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60]],o=new Intl.RelativeTimeFormat(Tt(e),{numeric:"auto"});for(const[t,a]of n)if(Math.abs(i)>=a)return Dt(o.format(Math.round(i/a),t),e);return Dt(o.format(Math.round(i),"second"),e)}(i,this.hass)}</span>`}_pill(t,e){const i="date"===t?e?.date:e?.time,n=i?"date"===t?function(t,e){const i=new Date(t.y,t.mo-1,t.d);try{return new Intl.DateTimeFormat(Tt(e),{day:"numeric",month:"short",year:"numeric"}).format(i)}catch{return xt(t)}}(i,this.hass):function(t,e,i,n){const o=new Date(2e3,0,1,t.h,t.m,t.s);try{return new Intl.DateTimeFormat(Tt(n),{hour:e?"numeric":"2-digit",minute:"2-digit",second:i?"2-digit":void 0,hourCycle:e?"h12":"h23"}).format(o)}catch{return St(t).slice(0,i?8:5)}}(i,this._twelveHour,!!this._config?.show_seconds,this.hass):"– –",o=this._open===t,a=!!this._draft?.[t];return F`<button
      class="pill ${o?"active":""} ${a?"draft":""}"
      ?disabled=${wt(this._stateObj)}
      aria-expanded=${o?"true":"false"}
      aria-label="${Ct(this.hass,t)}: ${n}"
      @click=${()=>this._togglePart(t)}
    >
      ${n}
    </button>`}render(){if(!this._config||!this.hass)return q;const t=this._config,e=this._error(),i=this._stateObj,n=this._iconStateObj,o=t.name??i?.attributes.friendly_name??t.entity??"",a=this._value,s=wt(i),r=this._parts,l=!e&&a&&this._open?this._open:null,c="confirm"===t.apply_mode,d=t.icon_tap_action??(t.icon_entity?"toggle":"more-info"),h=t.icon_entity?function(t){if(wt(t))return!1;const e=bt(t.entity_id);return!!["button","input_button","scene"].includes(e)||["on","open","opening","closing","playing","home"].includes(t.state)}(n):!s&&!e,_=t.icon_entity?n?.attributes.friendly_name??t.icon_entity:o,m="toggle"===d&&t.icon_entity?Ct(this.hass,"toggle_aria",{name:_}):Ct(this.hass,"more_info_aria",{name:_});return F`
      <ha-card style="--ctp-color:${u=t.icon_color,u&&"none"!==u?vt.has(u)?"disabled"===u?"var(--disabled-color, #bdbdbd)":`var(--${u}-color)`:u:"var(--blue-color, #2196f3)"}">
        <div class="container">
          <div class="row">
            <button
              class="shape ${h?"":"inactive"}"
              aria-label=${m}
              aria-pressed=${"toggle"===d&&t.icon_entity?String(h):q}
              ?disabled=${"none"===d}
              @click=${this._iconAction}
            >
              <ha-state-icon
                .hass=${this.hass}
                .stateObj=${n}
                .icon=${t.icon||(n?void 0:"mdi:calendar-clock")}
              ></ha-state-icon>
            </button>
            <div class="info">
              <span class="primary">${o}</span>
              ${e?F`<span class="secondary error">${e}</span>`:s?F`<span class="secondary">${Ct(this.hass,"unavailable")}</span>`:this._secondary()}
            </div>
            ${e?q:F`<div class="pills">${r.map(t=>this._pill(t,a))}</div>`}
          </div>
          <div class="collapse ${l?"open":""}">
            <div class="collapse-inner">
              ${l&&a?F`
                    <div
                      class="wheels ${l}"
                      role="group"
                      aria-label=${Ct(this.hass,l)}
                      @wheel-tick=${this._onWheelTick}
                      @wheel-rest=${()=>this.requestUpdate()}
                    >
                      <div class="band"></div>
                      ${"date"===l&&a.date?this._dateWheels(a.date):q}
                      ${"time"===l&&a.time?this._timeWheels(a.time):q}
                    </div>
                    ${c?F`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>${Ct(this.hass,"cancel")}</button>
                          <button class="text-button strong" ?disabled=${!this._draft&&!this._wheels.some(t=>t.turned)} @click=${this._confirm}>
                            ${Ct(this.hass,"done")}
                          </button>
                        </div>`:q}
                  `:q}
            </div>
          </div>
        </div>
      </ha-card>
    `;var u}}Ft.styles=s`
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
  `,t([ht({attribute:!1})],Ft.prototype,"hass",void 0),t([_t()],Ft.prototype,"_config",void 0),t([_t()],Ft.prototype,"_open",void 0),t([_t()],Ft.prototype,"_draft",void 0),t([_t()],Ft.prototype,"_narrow",void 0),customElements.get(Ut)||customElements.define(Ut,Ft),customElements.get(Vt)||customElements.define(Vt,class extends Ft{});const Wt=window;Wt.customCards=Wt.customCards||[],Wt.customCards.some(t=>t.type===Ut)||Wt.customCards.push({type:Ut,name:"Cupertino Date & Time Picker",description:"iOS-style wheel picker for dates and times (input_datetime, date, time, datetime), in Mushroom style.",preview:!0,documentationURL:"https://github.com/Michirieger/cupertino-date-time-picker-card",getEntitySuggestion:(t,e)=>Lt(t,e)?{config:{type:`custom:${Ut}`,entity:e}}:null}),console.info("%c CUPERTINO-DATE-TIME-PICKER-CARD %c 2.0.4 ","color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px","color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px");export{Ft as CupertinoDateTimePickerCard};
