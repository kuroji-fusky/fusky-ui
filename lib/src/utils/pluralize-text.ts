import { css } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { html } from "lit/static-html.js";
import FuskyUIElement from "../fusky-base-element";

@customElement("pluralize-text")
export class PluralizeText extends FuskyUIElement {
  @property({ type: Boolean })
  simplify = false

  @property({ type: Number, reflect: true })
  count = 0

  @property({ type: String, attribute: "singular" })
  singularString = null

  @property({ type: String, attribute: "plural" })
  pluralString = null

  @state()
  _isCountToOne = this.count === 1

  static css = [
    css`:host {
      display: contents;
    }`
  ]

  private _pluralConciler() {
    return this._isCountToOne ? this.singularString : this.pluralString
  }

  render() {
    return this.simplify
      ? html`${this.count} ${this._pluralConciler()}`
      : html`
        <slot name="counter">
          <span part="counter">${this.count}</span>
        </slot>
        <span part="plural"> ${this._pluralConciler()}</span>
        `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pluralize-text": PluralizeText
  }
}