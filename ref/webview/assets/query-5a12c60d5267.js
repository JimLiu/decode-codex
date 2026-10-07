import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $E as t,
  $Mt as n,
  Bvt as r,
  Din as i,
  GJt as a,
  Gjt as o,
  Gvt as s,
  KJt as c,
  Oin as l,
  QMt as u,
  R7t as d,
  Wjt as f,
  ZE as p,
  cft as m,
  f7t as h,
  ikt as g,
  j7t as _,
  mkt as v,
  oft as y,
  rkt as b,
  ukt as x,
  vYt as S,
} from "./app-shared-122c56612a72.js";
var C;
function w() {
  return (w = e(() => {
    (h(),
      v(),
      m(),
      c(),
      u(),
      p(),
      (C = d(a, ({ get: e }) => {
        if (
          !(
            e(n, `3734976009`) ||
            e(t, { layer: `2023018368`, parameter: `visor_enabled` })
          )
        )
          return !1;
        let r = e(y).data,
          i = e(b);
        return (i.status !== `loaded` || i.structure !== `personal`) &&
          r?.memoryWorkspaceEnabled === !1
          ? !1
          : (e(n, `1862054621`)
              ? (r?.m3mEnabled ?? r?.sunshineEnabled)
              : r?.sunshineEnabled) === !0;
      })));
  }))();
}
var T;
function E() {
  return (E = e(() => {
    (l(),
      (T = i({
        back: {
          id: `chatgptConversations.referenceImages.back`,
          defaultMessage: `Back`,
          description: `Button label that discards edits and returns to saved reference image details`,
        },
        detailsTitle: {
          id: `chatgptConversations.referenceImages.detailsTitle`,
          defaultMessage: `Reference photo`,
          description: `Title of the dialog showing a saved reusable image reference`,
        },
        detailsDescription: {
          id: `chatgptConversations.referenceImages.detailsDescription`,
          defaultMessage: `You saved this reference photo for faster image generation`,
          description: `Helper text in saved reference details explaining that the photo can be reused to generate images`,
        },
        edit: {
          id: `chatgptConversations.referenceImages.edit`,
          defaultMessage: `Edit`,
          description: `Button label that opens the form to edit a saved reusable image reference`,
        },
        editTitle: {
          id: `chatgptConversations.referenceImages.editTitle`,
          defaultMessage: `Edit reference`,
          description: `Title of the form for changing a saved reference image’s name, category, or photo`,
        },
        replacePhoto: {
          id: `chatgptConversations.referenceImages.replacePhoto`,
          defaultMessage: `Replace photo`,
          description: `Button label that opens the file picker to replace a saved reference image’s photo`,
        },
        deleteReference: {
          id: `chatgptConversations.referenceImages.deleteReference`,
          defaultMessage: `Delete reference`,
          description: `Button label for removing a saved reusable image reference without deleting its original Library image`,
        },
        deleteTitle: {
          id: `chatgptConversations.referenceImages.deleteTitle`,
          defaultMessage: `Delete reference?`,
          description: `Title of the confirmation dialog for deleting a saved reusable image reference`,
        },
        deleteDescription: {
          id: `chatgptConversations.referenceImages.deleteDescription`,
          defaultMessage: `This reference will be removed. The original image will stay in your Library.`,
          description: `Confirmation text explaining that deleting a saved reference removes the reference only and preserves its original image in Library`,
        },
        deleteDescriptionSpace: {
          id: `chatgptConversations.referenceImages.deleteDescription.space`,
          defaultMessage: `This reference will be removed. The original image will stay in your Space.`,
          description: `Confirmation text explaining that deleting a saved reference removes the reference only and preserves its original image in Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
        updateError: {
          id: `chatgptConversations.referenceImages.updateError`,
          defaultMessage: `Couldn’t update the reference. Try again`,
          description: `Error shown when updating the name, category, or photo of a saved reusable image reference fails`,
        },
        deleteError: {
          id: `chatgptConversations.referenceImages.deleteError`,
          defaultMessage: `Couldn’t delete the reference. Try again`,
          description: `Error shown when deleting a saved reusable image reference fails`,
        },
        updateSuccess: {
          id: `chatgptConversations.referenceImages.updateSuccess`,
          defaultMessage: `Updated {name}`,
          description: `Success message after editing a reusable image reference, where name is its display name`,
        },
        deleteSuccess: {
          id: `chatgptConversations.referenceImages.deleteSuccess`,
          defaultMessage: `Deleted {name} from your references`,
          description: `Success message after deleting a reusable image reference, where name is its display name`,
        },
        libraryManage: {
          id: `chatgptConversations.referenceImages.libraryManage`,
          defaultMessage: `View reference {name}`,
          description: `Accessible label for a saved reference chip that opens its details and management actions, where name is the reference’s display name`,
        },
        add: {
          id: `chatgptConversations.referenceImages.add`,
          defaultMessage: `Add`,
          description: `Short action label that opens a form for saving a suggested photo as a reusable image reference`,
        },
        addReference: {
          id: `chatgptConversations.referenceImages.addReference`,
          defaultMessage: `Add reference`,
          description: `Button label that opens a form for uploading and saving a reusable image reference`,
        },
        cancel: {
          id: `chatgptConversations.referenceImages.cancel`,
          defaultMessage: `Cancel`,
          description: `Button label that closes a reference image form without saving changes`,
        },
        chooseImage: {
          id: `chatgptConversations.referenceImages.chooseImage`,
          defaultMessage: `Choose image`,
          description: `Button label that opens the system file picker to choose a reusable reference image`,
        },
        confirmDescription: {
          id: `chatgptConversations.referenceImages.confirmDescription`,
          defaultMessage: `Use this image in future image requests`,
          description: `Helper text explaining that a saved reference image can be used in future image requests`,
        },
        confirmTitle: {
          id: `chatgptConversations.referenceImages.confirmTitle`,
          defaultMessage: `Confirm reference`,
          description: `Title of the dialog for classifying and naming a suggested reusable image reference`,
        },
        createError: {
          id: `chatgptConversations.referenceImages.createError`,
          defaultMessage: `Couldn’t add the reference. Try again`,
          description: `Error shown when uploading or saving a reusable image reference fails`,
        },
        dismissSuggestion: {
          id: `chatgptConversations.referenceImages.dismissSuggestion`,
          defaultMessage: `Dismiss reference suggestion`,
          description: `Accessible label for dismissing a suggestion to save a photo as a reusable image reference`,
        },
        entityAsset: {
          id: `chatgptConversations.referenceImages.entityAsset`,
          defaultMessage: `Other`,
          description: `Reference image category for an object or other subject that is not a person, pet, or place`,
        },
        entityName: {
          id: `chatgptConversations.referenceImages.entityName`,
          defaultMessage: `Name`,
          description: `Label and placeholder for the name used to mention a saved image reference in future prompts`,
        },
        entityPerson: {
          id: `chatgptConversations.referenceImages.entityPerson`,
          defaultMessage: `My friends`,
          description: `Reference image category for another person represented by the selected photo`,
        },
        entityPet: {
          id: `chatgptConversations.referenceImages.entityPet`,
          defaultMessage: `My pet`,
          description: `Reference image category for a pet represented by the selected photo`,
        },
        entityPlace: {
          id: `chatgptConversations.referenceImages.entityPlace`,
          defaultMessage: `My space`,
          description: `Reference image category for a place or space represented by the selected photo`,
        },
        entitySelf: {
          id: `chatgptConversations.referenceImages.entitySelf`,
          defaultMessage: `Me`,
          description: `Reference image category for a photo representing the signed-in user`,
        },
        entityType: {
          id: `chatgptConversations.referenceImages.entityType`,
          defaultMessage: `Reference type`,
          description: `Accessible label for the group of categories used to classify a reusable image reference`,
        },
        firstUseDescription: {
          id: `chatgptConversations.referenceImages.firstUseDescription`,
          defaultMessage: `You can now save photos of yourselves and others for easier image creation`,
          description: `Description in the one-time introduction to reusable personal image references`,
        },
        firstUsePreview: {
          id: `chatgptConversations.referenceImages.firstUsePreview`,
          defaultMessage: `Create an image of {name}`,
          description: `Example image-generation prompt in the one-time reference image introduction where name is the suggested subject name`,
        },
        firstUseTitle: {
          id: `chatgptConversations.referenceImages.firstUseTitle`,
          defaultMessage: `Faster image creation with personal references`,
          description: `Title of the one-time introduction to reusable personal image references`,
        },
        firstUseTry: {
          id: `chatgptConversations.referenceImages.firstUseTry`,
          defaultMessage: `Try it`,
          description: `Button label that dismisses the one-time reference image introduction and continues to the save form`,
        },
        libraryHeading: {
          id: `chatgptConversations.referenceImages.libraryHeading`,
          defaultMessage: `References`,
          description: `Heading above saved reusable image references at the start of the Library Images view`,
        },
        moreReferencesCount: {
          id: `chatgptConversations.referenceImages.moreReferencesCount`,
          defaultMessage: `+{count}`,
          description: `Compact count after stacked reference thumbnails showing how many additional saved references were used, where count is the number not represented by a visible thumbnail`,
        },
        reference: {
          id: `chatgptConversations.referenceImages.reference`,
          defaultMessage: `Reference`,
          description: `Compact label in a conversation suggestion offering to save a photo as a reusable image reference`,
        },
        save: {
          id: `chatgptConversations.referenceImages.save`,
          defaultMessage: `Save`,
          description: `Primary button label that saves a reusable image reference`,
        },
        saveSuccess: {
          id: `chatgptConversations.referenceImages.saveSuccess`,
          defaultMessage: `Added {name} to your references`,
          description: `Success message after saving a reusable image reference where name is its confirmed display name`,
        },
        selfEntityName: {
          id: `chatgptConversations.referenceImages.selfEntityName`,
          defaultMessage: `Self`,
          description: `Fixed canonical name saved for a reusable reference image representing the signed-in user; user-facing first-person copy may display Me or me instead`,
        },
        selfMention: {
          id: `chatgptConversations.referenceImages.selfMention`,
          defaultMessage: `me`,
          description: `Lowercase first-person label shown after the at sign for the signed-in user’s own saved reference photo`,
        },
        suggestionImageAlt: {
          id: `chatgptConversations.referenceImages.suggestionImageAlt`,
          defaultMessage: `Suggested reference image`,
          description: `Alt text for a photo that ChatGPT suggests saving as a reusable image reference`,
        },
        overlayAddLabel: {
          id: `chatgptConversations.referenceImages.overlayAddLabel`,
          defaultMessage: `Add this image as a reference`,
          description: `Accessible label for an action over a generated image that saves a suggested reusable image reference`,
        },
        overlayQuestionMark: {
          id: `chatgptConversations.referenceImages.overlayQuestionMark`,
          defaultMessage: `?`,
          description: `Visible question mark inside the action for saving a suggested image reference`,
        },
        usedReferencesLabel: {
          id: `chatgptConversations.referenceImages.usedReferencesLabel`,
          defaultMessage: `{count, plural, one {Show the reference used} other {Show the # references used}}`,
          description: `Accessible label for an action that shows the saved references used to create an image where count is the number used`,
        },
      })));
  }))();
}
function D(e) {
  return { "ChatGPT-Account-ID": e };
}
function O() {
  return (O = e(() => {
    S();
  }))();
}
function k(e) {
  return e.queryClient.invalidateQueries({ queryKey: A });
}
var A, j, M;
function N() {
  return (N = e(() => {
    (h(),
      v(),
      c(),
      o(),
      s(),
      O(),
      (A = [`chatgpt-reference-images`]),
      (j = d(a, ({ get: e }) => {
        let t = e(x),
          n = e(g);
        return t.status === `allowed` &&
          (!(`accountId` in t) || t.accountId === n)
          ? n
          : null;
      })),
      (M = _(a, ({ get: e }) => {
        let t = e(j);
        return {
          enabled: t != null,
          queryFn: async ({ signal: e }) => {
            let n = [],
              i = new Set(),
              a = async (o) => {
                e.throwIfAborted();
                let s = await r.safeGet(`/files/library/reference-images`, {
                  additionalHeaders: t == null ? void 0 : D(t),
                  parameters: { query: { cursor: o, limit: 50 } },
                  signal: e,
                });
                return (
                  n.push(...s.items),
                  s.next_cursor == null || i.has(s.next_cursor)
                    ? n
                    : (i.add(s.next_cursor), a(s.next_cursor))
                );
              };
            return a(null);
          },
          queryKey: [...A, t],
          staleTime: f.FIVE_MINUTES,
        };
      })));
  }))();
}
export {
  O as a,
  T as c,
  k as i,
  w as l,
  M as n,
  D as o,
  N as r,
  E as s,
  j as t,
  C as u,
};
//# sourceMappingURL=query-5a12c60d5267.js.map
