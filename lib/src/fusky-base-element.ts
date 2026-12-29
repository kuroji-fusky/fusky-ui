/** biome-ignore-all lint/complexity/noThisInStatic: lol */
import {
  type CSSResultGroup,
  LitElement
} from "lit"

/**
 * This is a base class built on top of {@link LitElement} and should not
 * be treated as a standalone web component.
 */
export default class FuskyUIElement extends LitElement {
  // dynamic style handling implemented from WebAwesome
  // https://github.com/shoelace-style/webawesome/blob/605f941bf8d705fa160bd688c0ce86575c88fec9/packages/webawesome/src/internal/webawesome-element.ts#L53C1-L59C4
  static css?: CSSResultGroup

  static get styles(): CSSResultGroup {
    const styles = Array.isArray(this.css)
      ? this.css : this.css
        ? [this.css]
        : [];

    return [...styles];
  }
}