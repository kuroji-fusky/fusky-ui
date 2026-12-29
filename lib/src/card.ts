import { css, html } from "lit";
import { customElement, property, } from "lit/decorators.js";
import FuskyUIElement from "./fusky-base-element";

@customElement("fusky-ui-card")
export class Card extends FuskyUIElement {
  @property({ type: String })
  heading = "Heading text"

  static css = [
    css`
    #card-wrapper {
      --fusky-gap-row: var(--fusky-ui-spacing-md);
      padding: var(--fusky-ui-spacing-md);
    }`
  ]

  render() {
    return html`
      <div id="card-wrapper" part="card" class="fusky-stack fusky-align-start">
        <slot name="embed"></slot>
        <slot name="heading">
          <h2 part="heading">${this.heading}</h2>
        </slot>
        <slot name="body"></slot>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "fusky-ui-card": Card
  }
}