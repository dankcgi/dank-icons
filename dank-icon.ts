class DankIcon extends HTMLElement {
  static get observedAttributes() {
    return ['name', 'width', 'height'];
  }

  constructor() {
    super();
    this.attachShadow({mode: 'open'})
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  getIconPaths(name: string) {
    const icons: Record<string, string> = {
      add: `
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      `,
      cart: `
        <path d="M5 7h14l-1 8H6l-1-8z"></path>
        <path d="M5 7L3 1H1"></path>
        <circle cx="9" cy="20" r="1"></circle>
        <circle cx="17" cy="20" r="1"></circle>
      `,
      close: `
        <path d="M6 18L18 6"></path>
        <path d="M6 6l12 12"></path>
      `,
      convert: `
        <rect x="2" y="3" width="8" height="6" rx="1"></rect>
        <rect x="14" y="15" width="8" height="6" rx="1"></rect>
        <path d="m10 6 4 4-4 4"></path>
        <line x1="10" y1="10" x2="14" y2="10"></line>
      `,
      delete: `
        <polyline points="3,6 5,6 21,6"></polyline>
        <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
      `,
      maximise: `
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
      `,
      refresh: `
        <path d="M23 4v6h-6"></path>
        <path d="M1 20v-6h6"></path>
        <path d="M3.51 9a9 9 0 0 1 14.13-3.36L23 10"></path>
        <path d="M20.49 15a9 9 0 0 1-14.13 3.36L1 14"></path>
      `,
      search: `
        <circle cx="11" cy="11" r="7"></circle>
        <line x1="16" y1="16" x2="20" y2="20"></line>
      `
    };

    return icons[name] || '';
  }

  render() {
    const name = this.getAttribute('name') || 'add';
    const isUpdateIcon = name === 'update';
    const defaultSize = isUpdateIcon ? 20 : 24;
    const width = this.getAttribute('width') || defaultSize;
    const height = this.getAttribute('height') || defaultSize;

    const iconPaths = this.getIconPaths(name);

    const svgAttributes = isUpdateIcon 
      ? 'fill="currentColor"'
      : `fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
    
    this.shadowRoot!.innerHTML = `
      <style>
        :host { display: inline-block; line-height: 0; }
        svg { display: block; }
      </style>
      <svg
        aria-hidden="true"
        viewbox="0 0 ${isUpdateIcon ? '20 20' : '24 24'}"
        width="${width}"
        heigh="${height}"
        ${svgAttributes}
        xmlns="https://www.w3.org/2000/svg"
      >
        ${iconPaths}
      </svg>
    `;

  }
}
customElements.define('dank-icon', DankIcon)