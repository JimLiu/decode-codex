import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t, n) {
  switch (t) {
    case `flashcards`: {
      let t = e.replace(/\.flashcards$/i, ``),
        r = t.match(/^(.*?)\s*\((\d+)\)$/);
      return r?.[1]?.trim()
        ? n.formatMessage(
            {
              id: `recall.flashcards.library.artifact.display_title.duplicate`,
              defaultMessage: `{title} Flashcards ({duplicateIndex})`,
              description: `Title shown for an automatically numbered saved flashcard deck in ChatGPT Library. Placeholder {title} is the learner’s original deck title, and {duplicateIndex} is the Library-generated number. Translate Flashcards and reorder it around the title as needed for the interface language.`,
            },
            { title: r[1].trim(), duplicateIndex: r[2] },
          )
        : /^flashcards$/i.test(t.trim())
          ? n.formatMessage({
              id: `recall.flashcards.library.artifact.display_title.untitled`,
              defaultMessage: `Flashcards`,
              description: `Standalone title for a saved flashcard deck without a meaningful name in ChatGPT Library lists, grids, viewer headers, sharing dialogs, and file pickers. Translate Flashcards as a concise name for a deck of study cards.`,
            })
          : n.formatMessage(
              {
                id: `recall.flashcards.library.artifact.display_title`,
                defaultMessage: `{title} Flashcards`,
                description: `Title shown for a saved flashcard deck in ChatGPT Library lists, grids, viewer headers, and sharing dialogs. Placeholder {title} is the learner’s original deck title without its internal .flashcards file extension; translate the word Flashcards and reorder it around the title as needed for the interface language.`,
              },
              { title: t },
            );
    }
    case `learning_quiz`:
      return e.replace(/\.learningquiz$/i, ``);
    case `writing_block`:
    case `chat_message_snapshot`:
      return e.replace(/\.md$/i, ``);
    case `app_block`:
    case `site_preview`:
      return e.replace(/\.html?$/i, ``);
    case null:
    case void 0:
    default:
      return e;
  }
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=library-file-display-title-92397dfb60f6.js.map
