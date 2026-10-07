import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Gvt as t, Hvt as n } from "./app-shared-122c56612a72.js";
import { FEn as r, PEn as i } from "./app-initial-69cd8dbddec5.js";
function a(e, t) {
  let r = e.attachments.flatMap((e) =>
    e.kind === `media_generation` &&
    e.generation_type === `image_gen` &&
    !e.output_blocked
      ? [e]
      : [],
  );
  return t.flatMap((e) => {
    let t =
      r.find((t) => t.id === e.id) ??
      r.find((t) => t.asset_pointer != null && t.asset_pointer === e.src);
    if (t == null) return [];
    let i = new URL(n(t.url) ?? t.url, window.location.href).href;
    return [
      {
        ...e,
        src: i,
        previewSrc: i,
        height: e.height ?? t.height,
        width: e.width ?? t.width,
      },
    ];
  });
}
function o(e) {
  return e.attachments.flatMap((e) => {
    if (
      e.kind !== `media_generation` ||
      e.generation_type !== `image_gen` ||
      e.output_blocked
    )
      return [];
    let t =
        e.asset_pointer ??
        `${e.id.startsWith(`file_`) ? `sediment` : `file-service`}://${e.id}`,
      n = (e.messages ?? [])
        .flatMap(i)
        .find((e) => e.src.split(`?`)[0] === t.split(`?`)[0]);
    return [
      {
        type: `generated-image`,
        isAnimated: n?.isAnimated,
        spritesheet: n?.spritesheet,
        id: e.id,
        chatGptGenerationId: e.generation_id,
        chatGptMessageId: e.message_id ?? void 0,
        src: t,
        width: e.width,
        height: e.height,
        status: `completed`,
      },
    ];
  });
}
function s() {
  return (s = e(() => {
    (r(), t());
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=image-data-d2b5879ae2fb.js.map
