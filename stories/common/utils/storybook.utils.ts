export const dedent = function (str: string): string {
  const lines = str.split('\n');

  // find the minimum indent in the code snippet
  let minIndent = Number.MAX_SAFE_INTEGER;
  for (const line of lines) {
    const trimmed = line.trimStart();
    const indent = line.length - trimmed.length;
    // ignore lines of pure whitespace
    if (indent === line.length) continue;
    minIndent = indent < minIndent ? indent : minIndent;
  }

  // remove that much indent
  let output = '';
  for (const line of lines) {
    output += line.substring(minIndent) + '\n';
  }

  return output.trim();
};

export const storyElement = function (): HTMLElement {
  return (
    (document.getElementsByClassName('sb-story')[0] as HTMLElement) ||
    (document.getElementById('storybook-root') as HTMLElement)
  );
};