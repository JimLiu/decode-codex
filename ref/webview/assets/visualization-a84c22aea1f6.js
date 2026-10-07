import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-e95d6b1ca1f3.js";
var d;
function f() {
  return (f = e(() => {
    d = `data:application/json;base64,eyJ2IjoiNS4xMi4yIiwiZnIiOjMwLCJpcCI6MCwib3AiOjEsInciOjY0MCwiaCI6NDAwLCJubSI6Ik1lYXN1cmUgYSBjZWxsIHdpdGggYSBzY2FsZSBiYXIiLCJkZGQiOjAsImFzc2V0cyI6W3siaWQiOiJtaWNyb3Njb3B5LWFuaW1hbC1jZWxsLXNwZWNpbWVuIiwidyI6Mzg0LCJoIjozODQsInUiOiIiLCJwIjoiaW1hZ2UtaWNvbi1hbmltYWwtY2VsbC1zcGVjaW1lbi12MUAzeC53ZWJwIiwiZSI6MH1dLCJmb250cyI6eyJsaXN0IjpbeyJmTmFtZSI6IkxlYXJuaW5nQmxvY2tTYW5zLVJlZ3VsYXIiLCJmRmFtaWx5IjoidWktc2Fucy1zZXJpZiIsImZTdHlsZSI6IlJlZ3VsYXIiLCJhc2NlbnQiOjc1fSx7ImZOYW1lIjoiTGVhcm5pbmdCbG9ja1NhbnMtU2VtaWJvbGQiLCJmRmFtaWx5IjoidWktc2Fucy1zZXJpZiIsImZTdHlsZSI6IlNlbWlCb2xkIiwiYXNjZW50Ijo3NX1dfSwibWFya2VycyI6W10sIm1ldGEiOnsiZ2VuZXJhdG9yIjoiZ2VuZXJhdGUucHkiLCJmYW1pbHkiOiJtaWNyb3Njb3B5LWFuZC1tZWFzdXJlbWVudCIsInJlc2VydmVkQ29udHJvbHMiOnsieCI6NTIwLCJ5IjoyODAsIndpZHRoIjoxMjAsImhlaWdodCI6MTIwfSwibGFiZWxBbmNob3JzIjp7ImNlbGxTaXplIjp7IngiOjI4NCwieSI6NDAuMjQsIm1heFdpZHRoIjoxODUsImFsaWduIjoibGVmdCIsImNvbG9yUm9sZSI6InByaW1hcnkifSwic2NhbGUiOnsieCI6MjAxLCJ5IjozMzYuMjQsIm1heFdpZHRoIjozMDUsImFsaWduIjoibGVmdCIsImNvbG9yUm9sZSI6Indhcm0ifX0sInRleHRMYXllck5hbWVzIjp7ImNlbGxTaXplIjoiY2VsbFNpemUgbGFiZWwiLCJzY2FsZSI6InNjYWxlIGxhYmVsIn19LCJsYXllcnMiOlt7ImRkZCI6MCwiaW5kIjo1LCJ0eSI6NSwibm0iOiJzY2FsZSBsYWJlbCIsImNsIjoibGVhcm5pbmctYmxvY2stbG90dGllLXRleHQtd2FybSIsInNyIjoxLCJrcyI6eyJvIjp7ImEiOjAsImsiOjEwMH0sInIiOnsiYSI6MCwiayI6MH0sInAiOnsiYSI6MCwiayI6WzIwMSwzNDhdfSwiYSI6eyJhIjowLCJrIjpbMCwwXX0sInMiOnsiYSI6MCwiayI6WzEwMCwxMDBdfX0sImFvIjowLCJ0Ijp7ImQiOnsiayI6W3sicyI6eyJmIjoiTGVhcm5pbmdCbG9ja1NhbnMtUmVndWxhciIsInMiOjI4LCJ0IjoiMTAgzrxtIiwiaiI6MCwidHIiOjAsImxoIjozNSwibHMiOjAsImZjIjpbMC44OTgwMzkyMTU2ODYyNzQ1LDAuNjAzOTIxNTY4NjI3NDUwOSwwLjI1ODgyMzUyOTQxMTc2NDczXX0sInQiOjB9XX0sInAiOnt9LCJtIjp7ImciOjEsImEiOnsiYSI6MCwiayI6WzAsMF19fSwiYSI6W119LCJpcCI6MCwib3AiOjEsInN0IjowLCJibSI6MH0seyJkZGQiOjAsImluZCI6NCwidHkiOjUsIm5tIjoiY2VsbFNpemUgbGFiZWwiLCJjbCI6ImxlYXJuaW5nLWJsb2NrLWxvdHRpZS10ZXh0LXByaW1hcnkiLCJzciI6MSwia3MiOnsibyI6eyJhIjowLCJrIjoxMDB9LCJyIjp7ImEiOjAsImsiOjB9LCJwIjp7ImEiOjAsImsiOlsyODQsNTJdfSwiYSI6eyJhIjowLCJrIjpbMCwwXX0sInMiOnsiYSI6MCwiayI6WzEwMCwxMDBdfX0sImFvIjowLCJ0Ijp7ImQiOnsiayI6W3sicyI6eyJmIjoiTGVhcm5pbmdCbG9ja1NhbnMtUmVndWxhciIsInMiOjI4LCJ0IjoiMzAgzrxtIiwiaiI6MCwidHIiOjAsImxoIjozNSwibHMiOjAsImZjIjpbMC4yMDM5MjE1Njg2Mjc0NTA5OCwwLjQ4MjM1Mjk0MTE3NjQ3MDYsMC43MDU4ODIzNTI5NDExNzY1XX0sInQiOjB9XX0sInAiOnt9LCJtIjp7ImciOjEsImEiOnsiYSI6MCwiayI6WzAsMF19fSwiYSI6W119LCJpcCI6MCwib3AiOjEsInN0IjowLCJibSI6MH0seyJkZGQiOjAsImluZCI6MywidHkiOjQsIm5tIjoiT25lIGV4YWN0IDEwLW1pY3JvbWV0ZXIgcmVmZXJlbmNlIGJhciIsInNyIjoxLCJrcyI6eyJvIjp7ImEiOjAsImsiOjEwMH0sInIiOnsiYSI6MCwiayI6MH0sInAiOnsiYSI6MCwiayI6WzAsMF19LCJhIjp7ImEiOjAsImsiOlswLDBdfSwicyI6eyJhIjowLCJrIjpbMTAwLDEwMF19fSwiYW8iOjAsInNoYXBlcyI6W3sidHkiOiJnciIsIm5tIjoiT25lIGV4YWN0IDEwLW1pY3JvbWV0ZXIgcmVmZXJlbmNlIGJhciIsImNsIjoibGVhcm5pbmctYmxvY2stbG90dGllLXN0cm9rZS13YXJtIiwiaXQiOlt7InR5Ijoic2giLCJrcyI6eyJhIjowLCJrIjp7ImkiOltbMCwwXSxbMCwwXV0sIm8iOltbMCwwXSxbMCwwXV0sInYiOltbMjAwLDMwNF0sWzI4MCwzMDRdXSwiYyI6ZmFsc2V9fX0seyJ0eSI6InNoIiwia3MiOnsiYSI6MCwiayI6eyJpIjpbWzAsMF0sWzAsMF1dLCJvIjpbWzAsMF0sWzAsMF1dLCJ2IjpbWzIwMCwyOTVdLFsyMDAsMzEzXV0sImMiOmZhbHNlfX19LHsidHkiOiJzaCIsImtzIjp7ImEiOjAsImsiOnsiaSI6W1swLDBdLFswLDBdXSwibyI6W1swLDBdLFswLDBdXSwidiI6W1syODAsMjk1XSxbMjgwLDMxM11dLCJjIjpmYWxzZX19fSx7InR5Ijoic3QiLCJjIjp7ImEiOjAsImsiOlswLjg5ODAzOTIxNTY4NjI3NDUsMC42MDM5MjE1Njg2Mjc0NTA5LDAuMjU4ODIzNTI5NDExNzY0NzNdfSwibyI6eyJhIjowLCJrIjoxMDB9LCJ3Ijp7ImEiOjAsImsiOjV9LCJsYyI6MiwibGoiOjIsIm1sIjo0fSx7InR5IjoidHIiLCJwIjp7ImEiOjAsImsiOlswLDBdfSwiYSI6eyJhIjowLCJrIjpbMCwwXX0sInMiOnsiYSI6MCwiayI6WzEwMCwxMDBdfSwiciI6eyJhIjowLCJrIjowfSwibyI6eyJhIjowLCJrIjoxMDB9fV19XSwiaXAiOjAsIm9wIjoxLCJzdCI6MCwiYm0iOjB9LHsiZGRkIjowLCJpbmQiOjIsInR5Ijo0LCJubSI6IkNlbGwgZGlhbWV0ZXIgaXMgZXhhY3RseSB0aHJlZSAxMC1taWNyb21ldGVyIGJhciBsZW5ndGhzIiwic3IiOjEsImtzIjp7Im8iOnsiYSI6MCwiayI6MTAwfSwiciI6eyJhIjowLCJrIjowfSwicCI6eyJhIjowLCJrIjpbMCwwXX0sImEiOnsiYSI6MCwiayI6WzAsMF19LCJzIjp7ImEiOjAsImsiOlsxMDAsMTAwXX19LCJhbyI6MCwic2hhcGVzIjpbeyJ0eSI6ImdyIiwibm0iOiJDZWxsIGRpYW1ldGVyIGlzIGV4YWN0bHkgdGhyZWUgMTAtbWljcm9tZXRlciBiYXIgbGVuZ3RocyIsImNsIjoibGVhcm5pbmctYmxvY2stbG90dGllLXN0cm9rZS1wcmltYXJ5IiwiaXQiOlt7InR5Ijoic2giLCJrcyI6eyJhIjowLCJrIjp7ImkiOltbMCwwXSxbMCwwXV0sIm8iOltbMCwwXSxbMCwwXV0sInYiOltbMjAwLDI2MF0sWzQ0MCwyNjBdXSwiYyI6ZmFsc2V9fX0seyJ0eSI6InNoIiwia3MiOnsiYSI6MCwiayI6eyJpIjpbWzAsMF0sWzAsMF1dLCJvIjpbWzAsMF0sWzAsMF1dLCJ2IjpbWzIwMCwyNTBdLFsyMDAsMjcwXV0sImMiOmZhbHNlfX19LHsidHkiOiJzaCIsImtzIjp7ImEiOjAsImsiOnsiaSI6W1swLDBdLFswLDBdXSwibyI6W1swLDBdLFswLDBdXSwidiI6W1s0NDAsMjUwXSxbNDQwLDI3MF1dLCJjIjpmYWxzZX19fSx7InR5Ijoic3QiLCJjIjp7ImEiOjAsImsiOlswLjI2Mjc0NTA5ODAzOTIxNTcsMC41NDUwOTgwMzkyMTU2ODYyLDAuNzY0NzA1ODgyMzUyOTQxMV19LCJvIjp7ImEiOjAsImsiOjEwMH0sInciOnsiYSI6MCwiayI6NX0sImxjIjoyLCJsaiI6MiwibWwiOjR9LHsidHkiOiJ0ciIsInAiOnsiYSI6MCwiayI6WzAsMF19LCJhIjp7ImEiOjAsImsiOlswLDBdfSwicyI6eyJhIjowLCJrIjpbMTAwLDEwMF19LCJyIjp7ImEiOjAsImsiOjB9LCJvIjp7ImEiOjAsImsiOjEwMH19XX1dLCJpcCI6MCwib3AiOjEsInN0IjowLCJibSI6MH0seyJkZGQiOjAsImluZCI6MSwidHkiOjIsIm5tIjoiQW5pbWFsLWNlbGwgc3BlY2ltZW4gd2l0aCBhIGNhbGlicmF0ZWQgdGhyZWUtYmFyIGRpYW1ldGVyIiwicmVmSWQiOiJtaWNyb3Njb3B5LWFuaW1hbC1jZWxsLXNwZWNpbWVuIiwic3IiOjEsImtzIjp7Im8iOnsiYSI6MCwiayI6MTAwfSwiciI6eyJhIjowLCJrIjowfSwicCI6eyJhIjowLCJrIjpbMjAwLjUsNDIuNV19LCJhIjp7ImEiOjAsImsiOlswLDBdfSwicyI6eyJhIjowLCJrIjpbNjIuMjM5NTgzMzMzMzMzMzM2LDYyLjIzOTU4MzMzMzMzMzMzNl19fSwiYW8iOjAsImlwIjowLCJvcCI6MSwic3QiOjAsImJtIjowfV19Cg==`;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      u(),
      c(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            cellSize: t.formatMessage({
              id: `learningBlock.microscopyScaleBarCellMeasurement.cellSize`,
              defaultMessage: `30 μm`,
            }),
            scale: t.formatMessage({
              id: `learningBlock.microscopyScaleBarCellMeasurement.scale`,
              defaultMessage: `10 μm`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyScaleBarCellMeasurement.ariaLabel`,
            defaultMessage: `How does a 10 μm scale bar show that a cell is about 30 μm wide?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-a84c22aea1f6.js.map
