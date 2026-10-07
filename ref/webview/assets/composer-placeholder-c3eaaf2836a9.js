import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return t > 0
    ? e.formatMessage(
        {
          id: `PromptTextarea.imagesAppEditPlaceholder`,
          defaultMessage: `Describe or edit {attachmentCount, plural, one {this image} other {these images}}`,
          description: `Placeholder text for the input field when using the images app edit mode`,
        },
        { attachmentCount: t },
      )
    : e.formatMessage({
        id: `PromptTextarea.imagesAppPlaceholder`,
        defaultMessage: `Describe a new image`,
        description: `Placeholder text for the input field when using the images app`,
      });
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=composer-placeholder-c3eaaf2836a9.js.map
