import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import FuskyUIElement from "../fusky-base-element";

@customElement("relative-date")
export class RelativeDate extends FuskyUIElement {
  @property()
  timedate = Date.now();

  render() {
    return html`<time timedate="${this.timedate}">${this.timedate}</time>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "relative-date": RelativeDate
  }
}