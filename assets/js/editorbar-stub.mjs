// Archival copy stub: the Framer editor bar (https://framer.com/edit/init.mjs) is
// Framer platform chrome for site editors, not site content. It is replaced with
// this no-op so the archival copy makes no requests to Framer's editor services.
export function createEditorBar() {
  return function EditorBar() {
    return null;
  };
}
export default createEditorBar;
