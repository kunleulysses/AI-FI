const main = document.querySelector('#content');
const nav = document.querySelector('#navigation');
let socket;
let generation = 0;
function el(tag, text, attrs = {}) {
  const n = document.createElement(tag);
  if (text !== null) n.textContent = text;
  for (const [key, value] of Object.entries(attrs)) n.setAttribute(key, value);
  return n;
}
function link(text, href, cy) {
  return el('a', text, { href, 'data-cy': cy });
}
async function api(path, data) {
  const r = await fetch(
    '/api/' + path,
    data === undefined
      ? {}
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        },
  );
  const body = await r.json().catch(() => ({}));
  if (!r.ok)
    throw Error(
      body.message || body.error || 'Request failed (' + r.status + ')',
    );
  return body;
}
function field(form, title, type, name, id) {
  const label = el('label', title);
  const input = el('input', null, { type, name, required: '', 'data-cy': id });
  if (type === 'password')
    input.autocomplete =
      location.pathname === '/register' ? 'new-password' : 'current-password';
  label.append(input);
  form.append(label);
  return input;
}
function go(path) {
  history.pushState({}, '', path);
  render();
}
window.onpopstate = () => render();
document.addEventListener('click', (event) => {
  const a = event.target.closest('a');
  if (a && a.origin === location.origin && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    go(a.pathname);
  }
});
async function render() {
  const version = ++generation;
  socket?.close();
  socket = undefined;
  let user;
  try {
    user = await api('auth/me');
  } catch {}
  if (version !== generation) return;
  nav.replaceChildren();
  main.replaceChildren();
  main.removeAttribute('data-cy');
  if (!user) {
    if (!['/', '/login', '/register'].includes(location.pathname)) {
      history.replaceState({}, '', '/login');
    }
    nav.append(link('Sign in', '/login', 'login-link'));
    if (location.pathname === '/') {
      main.append(
        el('h1', 'Your journal workspace'),
        el(
          'p',
          'Upload journal entries and explore their moods and recurring tags.',
        ),
        link('Create an account', '/register', 'register-link'),
      );
      return;
    }
    const register = location.pathname === '/register';
    main.append(el('h1', register ? 'Create an account' : 'Sign in'));
    const form = el('form');
    main.append(form);
    const name = register
      ? field(form, 'Username', 'text', 'username', 'username-input')
      : null;
    const email = field(form, 'Email', 'email', 'email', 'email-input');
    const password = field(
      form,
      'Password',
      'password',
      'password',
      'password-input',
    );
    if (register)
      form.append(
        el(
          'small',
          'Use at least eight characters, including upper and lowercase letters, a number, and a symbol such as !.',
        ),
      );
    const submit = el('button', register ? 'Create account' : 'Sign in', {
      'data-cy': register ? 'register-button' : 'login-button',
    });
    const status = el('p', null, { role: 'status' });
    form.append(
      submit,
      status,
      link(
        register ? 'Sign in' : 'Create an account',
        register ? '/login' : '/register',
        'switch-account-form',
      ),
    );
    form.onsubmit = async (e) => {
      e.preventDefault();
      submit.disabled = true;
      try {
        if (register)
          await api('auth/register', {
            username: name.value,
            email: email.value,
            password: password.value,
          });
        await api('auth/login', {
          email: email.value,
          password: password.value,
        });
        go('/data');
      } catch (err) {
        status.textContent = err.message;
      } finally {
        submit.disabled = false;
      }
    };
    return;
  }
  const logout = el('button', 'Sign out', {
    class: 'secondary',
    'data-cy': 'logout-button',
  });
  logout.onclick = async () => {
    try {
      await api('auth/logout', {});
      sessionStorage.removeItem('journalDataset');
      go('/login');
    } catch (err) {
      main.append(el('p', err.message));
    }
  };
  nav.append(
    link('Datasets', '/data', 'nav-data'),
    link('Chat', '/chat', 'nav-chat'),
    logout,
  );
  main.setAttribute('data-cy', 'dashboard');
  if (location.pathname === '/chat') return showChat(version);
  main.append(
    el('h1', 'Journal datasets'),
    el(
      'p',
      'Upload a JSON file containing journal entries. The local worker counts words, moods, and tags.',
    ),
  );
  const form = el('form');
  const file = field(form, 'Journal JSON', 'file', 'file', 'file-upload');
  file.accept = '.json,application/json';
  const submit = el('button', 'Upload dataset', {
    'data-cy': 'upload-confirm',
  });
  const status = el('p', null, { role: 'status' });
  const list = el('ul', null, { 'data-cy': 'dataset-list' });
  form.append(submit, status);
  main.append(form, el('h2', 'Your datasets'), list, el('p', null));
  async function update() {
    const { datasets } = await api('datasets');
    if (version !== generation) return;
    list.replaceChildren(
      ...datasets.map((d) => el('li', d.name + ' · ' + d.status)),
    );
    if (!datasets.length) list.append(el('li', 'No datasets yet.'));
    return datasets;
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    submit.disabled = true;
    try {
      const payload = JSON.parse(await file.files[0].text());
      const { id } = await api('datasets', payload);
      sessionStorage.setItem('journalDataset', id);
      status.replaceChildren(
        el('span', 'Upload received. ', { 'data-cy': 'upload-success' }),
        el('code', id, { 'data-cy': 'dataset-id' }),
      );
      for (let i = 0; i < 60 && generation === version; i++) {
        const items = await update();
        if (!items || items.find((d) => d.id === id)?.status !== 'processing')
          break;
        await new Promise((done) => setTimeout(done, 500));
      }
    } catch (err) {
      status.textContent = err.message;
    } finally {
      submit.disabled = false;
    }
  };
  try {
    await update();
  } catch (err) {
    status.textContent = err.message;
  }
}
async function showChat(version) {
  main.setAttribute('data-cy', 'chat-interface');
  main.append(el('h1', 'Explore a journal'));
  main.append(
    el(
      'p',
      'Local analysis reads the selected dataset. Ask about word count, moods, or tags.',
    ),
  );
  const { datasets } = await api('datasets');
  if (version !== generation) return;
  const ready = datasets.filter((d) => d.status === 'completed');
  if (!ready.length) {
    main.append(el('p', 'Upload a dataset and wait for processing to finish.'));
    return;
  }
  const form = el('form');
  main.append(form);
  const label = el('label', 'Dataset'),
    select = el('select', null, { 'data-cy': 'chat-dataset' });
  ready.forEach((d) => select.append(el('option', d.name, { value: d.id })));
  label.append(select);
  const last = sessionStorage.getItem('journalDataset');
  if (ready.some((d) => d.id === last)) select.value = last;
  const prompt = el('label', 'Question'),
    input = el('textarea', null, {
      required: '',
      'data-cy': 'chat-input',
      maxlength: '8000',
    });
  prompt.append(input);
  const send = el('button', 'Send', { 'data-cy': 'send-button' });
  const answer = el('output', null, {
    'data-cy': 'chat-response',
    'aria-live': 'polite',
  });
  form.append(label, prompt, send, answer);
  form.onsubmit = (e) => {
    e.preventDefault();
    send.disabled = true;
    answer.textContent = '';
    answer.dataset.state = 'streaming';
    const ws = new WebSocket(
      (location.protocol === 'https:' ? 'wss://' : 'ws://') +
        location.host +
        '/ws/chat',
    );
    socket = ws;
    const id = crypto.randomUUID();
    let chunks = 0;
    ws.onopen = () =>
      ws.send(
        JSON.stringify({
          type: 'message',
          messageId: id,
          content: input.value,
          datasetId: select.value,
        }),
      );
    const failed = () => {
      if (answer.dataset.state === 'streaming') {
        answer.textContent =
          'The analysis could not be completed. Please retry.';
        answer.dataset.state = 'failed';
      }
      send.disabled = false;
    };
    ws.onerror = failed;
    ws.onclose = failed;
    ws.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.type === 'error') {
          failed();
          ws.close();
          return;
        }
        if (data.event?.messageId !== id) return;
        if (data.event.type === 'token') {
          chunks++;
          answer.textContent += data.event.data;
        }
        if (data.event.type === 'complete') {
          answer.dataset.state = 'complete';
          answer.dataset.chunks = String(chunks);
          send.disabled = false;
          ws.close();
        }
      } catch {
        failed();
        ws.close();
      }
    };
  };
}
render().catch(() =>
  main.replaceChildren(
    el('p', 'The journal service is unavailable. Reload to retry.'),
  ),
);
