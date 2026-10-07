import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  GJt as n,
  KJt as r,
  Nin as i,
  Oin as a,
  eln as o,
  f7t as s,
  m7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { i as u, r as d } from "./team-dialogs-2232421f0684.js";
import { r as f, t as p } from "./state-d61d121cdc33.js";
function m(e) {
  let t = (0, g.c)(18),
    { accountId: r, team: a, space: o, onClose: s } = e,
    l = c(n),
    u;
  t[0] === o
    ? (u = t[1])
    : ((u =
        o == null
          ? (0, _.jsx)(i, {
              id: `teams.spaces.unset.title`,
              defaultMessage: `Unset Team Space?`,
              description: `Confirmation title for clearing a team's selected Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : (0, _.jsx)(i, {
              id: `teams.spaces.set.title`,
              defaultMessage: `Set Team Space?`,
              description: `Confirmation title for selecting a team's Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })),
      (t[0] = o),
      (t[1] = u));
  let p;
  t[2] !== o || t[3] !== a.name
    ? ((p =
        o == null
          ? (0, _.jsx)(i, {
              id: `teams.spaces.unset.description`,
              defaultMessage: `This clears the Team Space selection without changing sharing. Future scheduled task runs will no longer use its agent instructions.`,
              description: `Explains clearing the Team Space designation and its effect on future tasks. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : (0, _.jsx)(i, {
              id: `teams.spaces.set.description`,
              defaultMessage: `{space} will become the Team Space for {team}. Scheduled task runs will use the new Team Space's agent instructions.`,
              description: `Confirmation explaining that switching the Team Space changes scheduled task instructions. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              values: { space: o.name, team: a.name },
            })),
      (t[2] = o),
      (t[3] = a.name),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === o
    ? (m = t[6])
    : ((m =
        o == null
          ? (0, _.jsx)(i, {
              id: `teams.spaces.unset.confirm`,
              defaultMessage: `Clear selection`,
              description: `Button confirming clearing the Team Space selection`,
            })
          : (0, _.jsx)(i, {
              id: `teams.spaces.set.confirm`,
              defaultMessage: `Set as Team Space`,
              description: `Button confirming the selected Team Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })),
      (t[5] = o),
      (t[6] = m));
  let v;
  t[7] !== r || t[8] !== l || t[9] !== o?.id || t[10] !== a.id
    ? ((v = async () => {
        if (
          (
            await l.get(f).mutateAsync({
              accountId: r,
              teamId: a.id,
              changes: { team_space_id: o?.id ?? null },
            })
          ).primary.status === `failed`
        )
          throw Error(`team_space_update_failed`);
      }),
      (t[7] = r),
      (t[8] = l),
      (t[9] = o?.id),
      (t[10] = a.id),
      (t[11] = v))
    : (v = t[11]);
  let y;
  return (
    t[12] !== s || t[13] !== u || t[14] !== p || t[15] !== m || t[16] !== v
      ? ((y = (0, _.jsx)(d, {
          title: u,
          description: p,
          submitLabel: m,
          onSubmit: v,
          onSuccess: s,
          onClose: s,
          getErrorMessage: h,
        })),
        (t[12] = s),
        (t[13] = u),
        (t[14] = p),
        (t[15] = m),
        (t[16] = v),
        (t[17] = y))
      : (y = t[17]),
    y
  );
}
function h() {
  return t({
    id: `teams.spaces.selection.error`,
    defaultMessage: `Couldn’t update the Team Space. Check that the Space is active and shared with this team, then try again.`,
    description: `Error when saving a Team Space selection fails. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
  });
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = l()), s(), a(), r(), p(), u(), (_ = o()));
  }))();
}
v();
export { m as TeamSpaceSelectionDialog };
//# sourceMappingURL=selection-dialog-692cc67f14d2.js.map
