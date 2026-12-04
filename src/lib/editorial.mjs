import editorial from '../data/editorial.json' with { type: 'json' };

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const formulaText = item => `${escape(item.left)} <span class="not-equal">≠</span> ${escape(item.right)}`;

// One authored source supplies ordinary visible HTML and its Markdown alternate.
export function formulaMarkdown(home = false) {
  const rows = home ? editorial.home_formula_order.map(i => editorial.formulas[i]) : editorial.formulas;
  if (home) return `<div class="formula-set" aria-label="Work and authority">\n${rows.map((item, i) => `<p class="${i ? 'formula-secondary' : 'formula-primary'}" data-formula>${formulaText(item)}</p>`).join('\n')}\n<p class="formula-more"><a href="/understand/#work-and-authority">What these relationships mean ↗</a></p>\n</div>`;
  return `<ul class="formula-explanations">\n${rows.map(item => `<li><p><strong data-formula>${formulaText(item)}</strong> — ${escape(item.explanation)} <a href="${escape(item.route)}">${escape(item.mechanism)} →</a></p></li>`).join('\n')}\n</ul>`;
}

export function retentionMarkdown() {
  return editorial.retention.map(item => `- **[${item.label}](${item.route})** — ${item.text}${item.supporting_routes?.length ? ' ' + item.supporting_routes.map(link => `[${link.label}](${link.route})`).join(' · ') + '.' : ''}`).join('\n');
}
