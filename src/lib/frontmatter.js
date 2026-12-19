function parseFrontMatter(content) {
  const frontMatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);
  
  if (!match) {
    return { attributes: {}, body: content };
  }

  const rawYaml = match[1];
  const body = match[2];
  const attributes = {};

  const lines = rawYaml.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value = trimmed.slice(colonIdx + 1).trim();

    // Check if value is JSON array or string formatted
    if (value.startsWith('[') && value.endsWith(']')) {
      try {
        // Parse array of strings e.g. ["a", "b"]
        attributes[key] = JSON.parse(value);
      } catch {
        // Fallback simple CSV parsing
        attributes[key] = value.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, ''));
      }
    } else {
      // Remove wrapping quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      attributes[key] = value;
    }
  }

  return { attributes, body };
}

export default parseFrontMatter;
