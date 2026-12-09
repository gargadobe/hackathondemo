export default function decorate(block) {
  const [firstRow, ...descriptionRows] = [...block.children];
  const article = document.createElement('article');
  const header = document.createElement('header');
  const title = document.createElement('div');
  const description = document.createElement('div');

  article.className = 'custom-postcard-card';
  header.className = 'custom-postcard-header';
  title.className = 'custom-postcard-title';
  description.className = 'custom-postcard-description';

  // Detect image cells so an omitted image does not turn the title into a figure.
  [...(firstRow?.children || [])].forEach((cell) => {
    if (cell.querySelector('picture, img')) {
      const figure = document.createElement('figure');
      figure.className = 'custom-postcard-image';
      figure.append(...cell.childNodes);
      header.append(figure);
    } else {
      title.append(...cell.childNodes);
    }
  });

  if (title.hasChildNodes()) header.append(title);
  if (header.hasChildNodes()) article.append(header);

  descriptionRows.forEach((row) => {
    [...row.children].forEach((cell) => description.append(...cell.childNodes));
  });
  if (description.hasChildNodes()) article.append(description);

  block.replaceChildren(article);
}
