import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { _Q as t, vQ as n } from "./app-shared-122c56612a72.js";
import { KCn as r, WCn as i } from "./app-initial-69cd8dbddec5.js";
function a(e) {
  if (n(e)) return `document`;
  switch (i(e)) {
    case `docx`:
      return `document`;
    case `pdf`:
      return `pdf`;
    case `pptx`:
      return `presentation`;
    case `csv`:
    case `tsv`:
    case `xlsx`:
      return `spreadsheet`;
    case `ipynb`:
    case `tex`:
    case null:
      return null;
  }
}
function o(e) {
  switch (e.mimeType) {
    case `application/vnd.google-apps.document`:
      return `document`;
    case `application/vnd.google-apps.presentation`:
      return `presentation`;
    case `application/vnd.google-apps.spreadsheet`:
      return `spreadsheet`;
  }
  let t = a(e.name);
  if (t != null) return t;
  switch (e.category) {
    case `audio`:
      return `audio`;
    case `image`:
      return `image`;
    case `other`:
      return `other`;
    case `pdf`:
      return `pdf`;
    case `text`:
      return `text`;
    case `video`:
      return `video`;
  }
}
function s(e) {
  switch (e) {
    case `document`:
    case `pdf`:
    case `presentation`:
    case `spreadsheet`:
      return !0;
    case `audio`:
    case `image`:
    case `other`:
    case `text`:
    case `video`:
      return !1;
  }
}
function c() {
  return (c = e(() => {
    (r(), t());
  }))();
}
export { s as i, a as n, c as r, o as t };
//# sourceMappingURL=file-type-6b06294a6ed3.js.map
