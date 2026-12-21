import { rawEntries } from '../../lib/bibliography';

// One .bib file per entry, copied from the source as-is.
export async function getStaticPaths() {
  return (await rawEntries()).map((entry) => ({ params: { key: entry.key }, props: { text: entry.text } }));
}

export function GET({ props }: { props: { text: string } }) {
  return new Response(props.text);
}
