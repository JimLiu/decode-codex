// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
// Pure floating Quick Chat sizing, docking, snapping, and zoom normalization.
import type {
  QuickChatDockPosition,
  QuickChatSize,
} from "./state";

export const QUICK_CHAT_EDGE_INSET = 16;
export const QUICK_CHAT_MINIMUM_HEIGHT = 400;
export const QUICK_CHAT_MINIMUM_WIDTH = 400;
export const QUICK_CHAT_VIEWPORT_VERTICAL_CHROME = 32 + 46;

export type QuickChatPoint = { x: number; y: number };
export type QuickChatRect = QuickChatPoint & QuickChatSize;
export type QuickChatResizeEdge = "left" | "right";

export function clampQuickChatDimension(
  value: number,
  minimum: number,
  maximum: number,
) {
  return Math.min(Math.max(value, minimum), maximum);
}

export function getQuickChatDockPosition(
  dockPosition: QuickChatDockPosition,
  size: QuickChatSize,
  viewportHeight: number,
  viewportWidth: number,
): QuickChatPoint {
  if (dockPosition == null) {
    return {
      x: Math.round((viewportWidth - size.width) / 2),
      y: Math.round((viewportHeight - size.height) / 2),
    };
  }
  return {
    x:
      dockPosition === "bottom-left"
        ? QUICK_CHAT_EDGE_INSET
        : viewportWidth - size.width - QUICK_CHAT_EDGE_INSET,
    y: viewportHeight - size.height - QUICK_CHAT_EDGE_INSET,
  };
}

function squaredDistance(rect: Pick<DOMRect, "left" | "top">, point: QuickChatPoint) {
  return (rect.left - point.x) ** 2 + (rect.top - point.y) ** 2;
}

export function chooseNearestQuickChatDock(
  rect: Pick<DOMRect, "height" | "left" | "top" | "width">,
  viewportHeight: number,
  viewportWidth: number,
): QuickChatDockPosition {
  const size = { height: rect.height, width: rect.width };
  return ([null, "bottom-left", "bottom-right"] as const).reduce<QuickChatDockPosition>(
    (nearest, candidate) =>
      squaredDistance(
        rect,
        getQuickChatDockPosition(candidate, size, viewportHeight, viewportWidth),
      ) <
      squaredDistance(
        rect,
        getQuickChatDockPosition(nearest, size, viewportHeight, viewportWidth),
      )
        ? candidate
        : nearest,
    null,
  );
}

export function getQuickChatWidthResizeTranslation({
  currentDock,
  currentSize,
  currentTranslationX,
  edge,
  nextWidth,
  viewportHeight,
  viewportWidth,
}: {
  currentDock: QuickChatDockPosition;
  currentSize: QuickChatSize;
  currentTranslationX: number;
  edge: QuickChatResizeEdge;
  nextWidth: number;
  viewportHeight: number;
  viewportWidth: number;
}) {
  const currentLeft =
    getQuickChatDockPosition(
      currentDock,
      currentSize,
      viewportHeight,
      viewportWidth,
    ).x + currentTranslationX;
  const desiredLeft =
    edge === "left" ? currentLeft + currentSize.width - nextWidth : currentLeft;
  const clampedLeft = Math.min(
    viewportWidth - nextWidth - QUICK_CHAT_EDGE_INSET,
    Math.max(QUICK_CHAT_EDGE_INSET, desiredLeft),
  );
  return (
    clampedLeft -
    getQuickChatDockPosition(
      currentDock,
      { ...currentSize, width: nextWidth },
      viewportHeight,
      viewportWidth,
    ).x
  );
}

export function getQuickChatSizeConstraints(
  viewportHeight: number,
  viewportWidth: number,
) {
  const maximumSize = {
    height: Math.max(0, viewportHeight - QUICK_CHAT_VIEWPORT_VERTICAL_CHROME),
    width: viewportWidth / 2,
  };
  return {
    maximumSize,
    minimumSize: {
      height: Math.min(QUICK_CHAT_MINIMUM_HEIGHT, maximumSize.height),
      width: Math.min(QUICK_CHAT_MINIMUM_WIDTH, maximumSize.width),
    },
  };
}

export function constrainQuickChatSize(
  size: QuickChatSize,
  viewportHeight: number,
  viewportWidth: number,
): QuickChatSize {
  const { maximumSize, minimumSize } = getQuickChatSizeConstraints(
    viewportHeight,
    viewportWidth,
  );
  return {
    height: clampQuickChatDimension(
      size.height,
      minimumSize.height,
      maximumSize.height,
    ),
    width: clampQuickChatDimension(
      size.width,
      minimumSize.width,
      maximumSize.width,
    ),
  };
}

export function normalizeQuickChatRectForZoom(
  rect: Pick<DOMRect, "height" | "width" | "x" | "y">,
  zoom: number,
): QuickChatRect {
  return {
    height: rect.height / zoom,
    width: rect.width / zoom,
    x: rect.x / zoom,
    y: rect.y / zoom,
  };
}
