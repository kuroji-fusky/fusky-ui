import { html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import FuskyUIElement from './fusky-base-element';

export class MermaidDiagram extends FuskyUIElement {
  @property({ type: String })
  theme: 'default' | 'forest' | 'dark' | 'neutral' = 'default';

  @state()
  private _svg = "";

  @state()
  private _errorMsg = "";

  private _diagramId = `mermaid-${crypto.randomUUID()}`;

  private async _renderDatMermaid() {

  }

  async updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has("_code") || changedProperties.has('theme')) {
      await this._renderDatMermaid();
    }
  }
  render() {
    return html`
      <slot @slotchange=${this._onSlotChange}></slot>
      ${this._errorMsg
        ? html`<div class="error">${this._errorMsg}</div>`
        : html`<div class="diagram-container">${unsafeHTML(this._svg)}</div>`}
    `;
  }

}