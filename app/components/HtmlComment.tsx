/* Emits a real HTML comment into the rendered output.

   React cannot render a bare comment node, so this wraps one in a hidden
   <span>. Used for the [VERIFY WITH CLIENT] and [PLACEHOLDER] markers, which
   must survive into view-source where the client's developer will see them. */

export default function HtmlComment({ text }: { text: string }) {
  return (
    <span
      hidden
      dangerouslySetInnerHTML={{
        // `--` cannot appear inside an HTML comment, so break any occurrence.
        __html: `<!-- ${text.replace(/-{2,}/g, '- ')} -->`,
      }}
    />
  );
}
