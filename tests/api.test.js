const request = require('supertest');
const app = require('../server/app');
const db = require('../server/db');

describe('SnippetVault API', () => {
  // Clear the table before each test
  beforeEach(() => {
    db.saveSnippets([]);
  });

  afterAll(() => {
    // cleanup
    db.saveSnippets([]);
  });

  it('should create a new snippet', async () => {
    const res = await request(app)
      .post('/api/snippets')
      .send({
        title: 'Test Snippet',
        language: 'javascript',
        code: 'console.log("hello");',
        tags: 'test, node'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toEqual('Test Snippet');
  });

  it('should not create a snippet with missing fields', async () => {
    const res = await request(app)
      .post('/api/snippets')
      .send({
        title: 'Missing Code'
      });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.error).toBeDefined();
  });

  it('should fetch all snippets', async () => {
    // Insert dummy data
    db.saveSnippets([
      { id: 1, title: 'A', language: 'js', code: 'code A', tags: '', created_at: new Date().toISOString() },
      { id: 2, title: 'B', language: 'py', code: 'code B', tags: '', created_at: new Date().toISOString() }
    ]);

    const res = await request(app).get('/api/snippets');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toEqual(2);
  });

  it('should search snippets', async () => {
    db.saveSnippets([
      { id: 1, title: 'Fetch API', language: 'js', code: 'fetch()', tags: 'api, network', created_at: new Date().toISOString() },
      { id: 2, title: 'Express Setup', language: 'js', code: 'app.listen()', tags: 'backend', created_at: new Date().toISOString() }
    ]);

    const res = await request(app).get('/api/snippets?search=Fetch');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toEqual(1);
    expect(res.body[0].title).toEqual('Fetch API');
  });

  it('should delete a snippet', async () => {
    db.saveSnippets([
      { id: 1, title: 'To Delete', language: 'js', code: 'rm', tags: '', created_at: new Date().toISOString() }
    ]);

    const res = await request(app).delete(`/api/snippets/1`);
    expect(res.statusCode).toEqual(200);

    const fetchRes = await request(app).get('/api/snippets');
    expect(fetchRes.body.length).toEqual(0);
  });

  it('should return 404 when deleting non-existent snippet', async () => {
    const res = await request(app).delete(`/api/snippets/99999`);
    expect(res.statusCode).toEqual(404);
  });
});
