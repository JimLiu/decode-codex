import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, s.c)(6),
    { error: r } = e;
  switch (r) {
    case `missing-key`: {
      let e;
      return (
        n[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.missingKey`,
              defaultMessage: `Enter a key`,
              description: `Validation error when an environment variable has no name`,
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      );
    }
    case `invalid-key`: {
      let e;
      return (
        n[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.invalidKey`,
              defaultMessage: `Start the key with a letter or underscore, then use only letters, numbers or underscores (up to 256 characters)`,
              description: `Explains the permitted format of an environment variable name`,
            })),
            (n[1] = e))
          : (e = n[1]),
        e
      );
    }
    case `reserved-key`: {
      let e;
      return (
        n[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.reservedKey`,
              defaultMessage: `This key is reserved by the platform. Choose a different key`,
              description: `Validation error when a runtime variable name overrides a reserved platform environment variable`,
            })),
            (n[2] = e))
          : (e = n[2]),
        e
      );
    }
    case `duplicate`: {
      let e;
      return (
        n[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.duplicate`,
              defaultMessage: `This key is already used by another variable or proxy secret`,
              description: `Error when a variable key conflicts with another runtime variable or network proxy placeholder`,
            })),
            (n[3] = e))
          : (e = n[3]),
        e
      );
    }
    case `missing-value`: {
      let e;
      return (
        n[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.missingValue`,
              defaultMessage: `Enter a value; leave it blank only to keep an existing saved value`,
              description: `Validation error for a new environment variable without a value`,
            })),
            (n[4] = e))
          : (e = n[4]),
        e
      );
    }
    case `invalid-value`: {
      let e;
      return (
        n[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, c.jsx)(t, {
              id: `restricted.environmentSetup.variables.invalidValue`,
              defaultMessage: `Remove null characters from the value`,
              description: `Validation error for an environment variable value containing a null character`,
            })),
            (n[5] = e))
          : (e = n[5]),
        e
      );
    }
  }
}
function o(e) {
  let n = (0, s.c)(2),
    { name: r } = e,
    i;
  return (
    n[0] === r
      ? (i = n[1])
      : ((i = (0, c.jsx)(t, {
          id: `restricted.environmentSetup.variables.invalidSavedKey`,
          defaultMessage: `Couldn’t save environment variable “{name}”. Choose a valid, non-reserved key that isn’t used by another variable or proxy secret`,
          description: `Error identifying the runtime variable whose name is invalid, reserved, or shared with another runtime variable or network secret`,
          values: { name: r },
        })),
        (n[0] = r),
        (n[1] = i)),
    i
  );
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = i()), n(), (c = r()));
  }))();
}
export { a as n, l as r, o as t };
//# sourceMappingURL=validation-message-dabbd316d1ac.js.map
