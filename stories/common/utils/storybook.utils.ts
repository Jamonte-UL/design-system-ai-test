/** Finds the line with the least indentation, and removes that much indentation from all lines. */
export const dedent = function (str: string, redent: number = 0): string {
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
    output += ' '.repeat(redent) + line.substring(minIndent) + '\n';
  }

  return output.substring(0, output.length - 1);
};

/** Indents all but the first line by the given amount */
export const indent = function (str: string, spaces: number): string {
  const lines = str.split('\n');
  let output = lines[0];
  let first = true;

  for (let i = 1; i < lines.length; i++) {
    if (!first) output += ' '.repeat(spaces);
    output += lines[i] + '\n';
    first = false;
  }
  return output.substring(0, output.length - 1);
};

export const storyElement = function (): HTMLElement {
  return (
    (document.getElementsByClassName('sb-story')[0] as HTMLElement) ||
    (document.getElementById('storybook-root') as HTMLElement)
  );
};

export const conditional = function (included, content) {
  if (included) {
    return content;
  } else {
    return '<<<--->>>';
  }
};

export const clearConditionals = function (content) {
  const lines = content.split('\n');
  let output = '';
  for (let line of lines) {
    if (!line.includes('<<<--->>>')) {
      output += line + '\n';
    }
  }
  return dedent(output.substring(0, output.length - 1));
};
