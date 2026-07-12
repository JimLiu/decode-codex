// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type { SVGProps } from "react";

export function CodexMicroSettingsIcon(props: SVGProps<SVGSVGElement>) {
  const cells = [[7.25,4.25,1.5],[10.25,4.25,1.5],[4.25,7.25,1.5],[7.25,7.25,1.5],[10.25,7.25,1.5],[4.25,10.25,1.5],[7.25,10.25,4.5]] as const;
  return <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x={2.45} y={2.45} width={11.1} height={11.1} rx={1.9} stroke="currentColor" strokeWidth={0.9}/>
    <circle cx={5} cy={5} r={1.1} fill="currentColor"/>
    {cells.map(([x,y,width]) => <rect key={`${x}:${y}`} x={x} y={y} width={width} height={1.5} rx={0.375} fill="currentColor"/>)}
  </svg>;
}

export function initCodexMicroSettingsIconChunk(): void {}
