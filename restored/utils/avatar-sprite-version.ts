// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

const AVATAR_SPRITE_ROW_COUNT_BY_VERSION: Record<number, number> = {
  1: 9,
  2: 11,
};

export function getAvatarSpriteRowCount(
  spriteVersionNumber: number = 1,
): number | undefined {
  return AVATAR_SPRITE_ROW_COUNT_BY_VERSION[spriteVersionNumber];
}

export function initAvatarSpriteVersionChunk(): void {}
