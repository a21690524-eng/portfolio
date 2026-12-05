document.getElementById('year').textContent = new Date().getFullYear();

// ---- Load projects from the backend ----
const list = document.getElementById('project-list');

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;       // textContent keeps DB content from running as HTML
  if (className) node.className = className;
  return node;
}

function renderProject(p) {
  const card = el('article', '', 'project');
  card.appendChild(el('h3', p.title));
  card.appendChild(el('p', p.description));

  if (p.tech && p.tech.length) {
    const tags = el('ul', '', 'tags');
    p.tech.forEach((t) => tags.appendChild(el('li', t)));
    card.appendChild(tags);
  }

  const links = el('div', '', 'links');
  [['Live site', p.liveUrl], ['Source', p.repoUrl]].forEach(([label, url]) => {
    if (url && /^https?:\/\//i.test(url)) {
      const a = el('a', label);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      links.appendChild(a);
    }
  });
  if (links.children.length) card.appendChild(links);
  return card;
}

async function loadProjects() {
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('Request failed');
    const projects = await res.json();
    list.replaceChildren();
    if (!projects.length) {
      list.appendChild(el('p', 'No projects yet. Add some with npm run seed.', 'muted'));
      return;
    }
    projects.forEach((p) => list.appendChild(renderProject(p)));
  } catch (err) {
    list.replaceChildren(el('p', 'Projects could not be loaded. Refresh the page to try again.', 'muted'));
  }
}
loadProjects();

// ---- Contact form ----
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  const data = Object.fromEntries(new FormData(form));

  status.className = '';
  status.textContent = 'Sending…';
  button.disabled = true;

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Something went wrong.');
    status.className = 'ok';
    status.textContent = 'Message sent. Thank you!';
    form.reset();
  } catch (err) {
    status.className = 'error';
    status.textContent = err.message;
  } finally {
    button.disabled = false;
  }
});
