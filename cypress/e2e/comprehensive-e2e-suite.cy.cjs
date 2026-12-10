const {
  waitForDatasetProcessing,
} = require('../support/dataset-processing.cjs');

const field = (key) => cy.get('[data-cy="' + key + '"]');
const credentials = () => {
  const suffix = crypto.randomUUID().slice(0, 8);
  return {
    username: 'cypress' + suffix,
    email: 'journal' + suffix + '@example.test',
    password: 'JournalExample9!',
  };
};
function register(account) {
  cy.visit('/register');
  field('username-input').type(account.username);
  field('email-input').type(account.email);
  field('password-input').type(account.password, { log: false });
  field('register-button').click();
  field('file-upload').should('be.visible');
}
function upload() {
  const input = {
    name: 'Cypress journal',
    type: 'journal_entries',
    data: {
      entries: [
        { content: 'Long walk', mood: 'calm', tags: ['walk'] },
        { content: 'Read quietly', mood: 'calm', tags: ['book'] },
      ],
    },
  };
  field('file-upload').selectFile({
    contents: Cypress.Buffer.from(JSON.stringify(input)),
    fileName: 'journal.json',
    mimeType: 'application/json',
  });
  field('upload-confirm').click();
  field('dataset-id').then((receipt) =>
    waitForDatasetProcessing(cy, '/api', receipt, {}),
  );
}
describe('Journal workspace', () => {
  before(() =>
    cy.request('/ready').its('body.status').should('equal', 'ready'),
  );

  it('registers, uploads, polls the receipt, streams this dataset, and signs out', () => {
    register(credentials());
    upload();
    field('nav-chat').click();
    field('chat-input').type('Summarize this journal');
    field('send-button').click();
    field('chat-response').should('have.attr', 'data-state', 'complete');
    field('chat-response')
      .should('contain.text', '2 entries, 4 words')
      .and('contain.text', 'Moods: calm (2)');
    field('chat-response')
      .invoke('attr', 'data-chunks')
      .then((value) => expect(Number(value)).to.be.greaterThan(1));
    field('logout-button').click();
    field('login-button').should('be.visible');
    cy.request({ url: '/api/datasets', failOnStatusCode: false })
      .its('status')
      .should('equal', 401);
  });

  it('allows a fresh connection after a browser closes its previous chat connection', () => {
    register(credentials());
    upload();
    field('nav-chat').click();
    field('chat-input').should('be.visible');
    cy.window().then(
      (win) =>
        new Cypress.Promise((resolve, reject) => {
          const ws = new win.WebSocket(
            win.location.origin.replace(/^http/, 'ws') + '/ws/chat',
          );
          ws.onopen = () => ws.close(1000);
          ws.onclose = (event) =>
            event.code === 1000
              ? resolve()
              : reject(new Error('Unexpected close ' + event.code));
          ws.onerror = () =>
            reject(new Error('Authenticated connection failed'));
        }),
    );
    field('chat-input').type('What are the tags?');
    field('send-button').click();
    field('chat-response').should('have.attr', 'data-state', 'complete');
    field('chat-response').should('contain.text', 'Tags: book (1), walk (1)');
  });

  it('restores the saved upload after signing out and back in', () => {
    const account = credentials();
    register(account);
    upload();
    field('logout-button').click();
    field('email-input').type(account.email);
    field('password-input').type(account.password, { log: false });
    field('login-button').click();
    field('dataset-list').should('contain.text', 'Cypress journal · completed');
  });
});
