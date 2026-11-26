function ringkasCatatan(notes) {
  let teks = '';

  if (Array.isArray(notes)) {
    teks = notes
      .map(x => typeof x === 'string' ? x : (x && x.note) || '')
      .filter(Boolean)
      .join('\n');
  } else if (typeof notes === 'string') {
    teks = notes;
  }

  return teks
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p\s*>/gi, '\n\n')
    .replace(/<\/li\s*>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, 4000);
}

module.exports = { ringkasCatatan };