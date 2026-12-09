export default function decorate(block) {
  const [fieldRow, actionRow] = [...block.children];
  const fieldCell = fieldRow?.firstElementChild;
  const actionCell = actionRow?.firstElementChild;
  const labelText = fieldCell?.querySelector('h1, h2, h3, h4, h5, h6')
    ?.textContent.trim() || 'Search this page';
  const placeholder = fieldCell?.querySelector('p')?.textContent.trim()
    || 'Find a topic on this page';
  const buttonText = actionCell?.querySelector('a')?.textContent.trim()
    || actionCell?.textContent.trim() || 'Find matches';

  const form = document.createElement('form');
  form.setAttribute('role', 'search');
  form.setAttribute('aria-label', labelText);

  const field = document.createElement('label');
  field.className = 'search-temp-4-field';
  const label = document.createElement('span');
  label.className = 'search-temp-4-label';
  label.textContent = labelText;
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = placeholder;
  field.append(label, input);

  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'button accent search-temp-4-submit';
  button.textContent = buttonText;
  form.append(field, button);

  const status = document.createElement('p');
  status.className = 'search-temp-4-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');
  const results = document.createElement('ul');
  results.className = 'search-temp-4-results';
  results.setAttribute('aria-label', 'Matching page content');
  results.hidden = true;

  const clearResults = () => {
    status.textContent = '';
    results.replaceChildren();
    results.hidden = true;
  };

  const search = (event) => {
    event.preventDefault();
    clearResults();
    const query = input.value.trim().toLocaleLowerCase();
    if (!query) {
      status.textContent = 'Enter a word or phrase to search this page.';
      input.focus();
      return;
    }

    const scope = block.closest('main') || document.body;
    const candidates = [...scope.querySelectorAll(
      'h1, h2, h3, h4, h5, h6, p, li, dt, dd, th, td, summary, figcaption',
    )].filter((element) => !element.closest(
      '.search-temp-4, [role="search"], [hidden], [aria-hidden="true"]',
    ) && element.getClientRects().length > 0
      && element.textContent.toLocaleLowerCase().includes(query));
    const matches = candidates.filter((element) => !candidates.some(
      (other) => other !== element && element.contains(other),
    ));

    matches.forEach((element) => {
      const item = document.createElement('li');
      item.textContent = element.textContent.trim();
      results.append(item);
    });
    results.hidden = matches.length === 0;
    status.textContent = matches.length
      ? `${matches.length} result${matches.length === 1 ? '' : 's'} found on this page.`
      : 'No results found on this page. Try another word or phrase.';
  };

  input.addEventListener('input', clearResults);
  // Studio can block native form submission before the submit event fires.
  button.addEventListener('click', search);
  form.addEventListener('submit', search);
  block.replaceChildren(form, status, results);
}
