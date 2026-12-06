import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { before, describe, it } from 'node:test';
import Fastify from 'fastify';
import db from '../src/drivers/sqlite';
import { registerRoutes } from '../routes';
import { createBookSchema } from '../src/features/booking/create-book/create-book.schema';
import { createMemberSchema } from '../src/features/membership/create-member/create-member.schema';

describe('Backend API & Validation (in-memory SQLite)', () => {
  const app = Fastify();

  before(() => {
    const initSql = fs.readFileSync(path.join(__dirname, '..', 'init.sql'), 'utf-8');
    db.exec(initSql);
    registerRoutes(app);
  });

  it('validates create-book Zod schema and rejects missing title', () => {
    const valid = createBookSchema.safeParse({
      body: {
        title: 'Clean Architecture',
        author: 'Robert C. Martin',
        genre: 'Software Engineering',
        publishedYear: 2017,
      },
    });
    assert.equal(valid.success, true);

    const invalid = createBookSchema.safeParse({
      body: {
        title: '',
        author: 'Robert C. Martin',
        genre: 'Software Engineering',
        publishedYear: 2017,
      },
    });
    assert.equal(invalid.success, false);
  });

  it('validates create-member Zod schema and rejects invalid email', () => {
    const valid = createMemberSchema.safeParse({
      body: {
        name: 'Alice Silva',
        email: 'alice@example.com',
        phone: '11999990000',
      },
    });
    assert.equal(valid.success, true);

    const invalid = createMemberSchema.safeParse({
      body: {
        name: 'Alice Silva',
        email: 'not-an-email',
        phone: '11999990000',
      },
    });
    assert.equal(invalid.success, false);
  });

  it('creates and lists books via /api/booking/books', async () => {
    const createRes = await app.inject({
      method: 'POST',
      url: '/api/booking/books',
      payload: {
        title: 'Domain-Driven Design',
        author: 'Eric Evans',
        genre: 'Architecture',
        publishedYear: 2003,
      },
    });
    assert.equal(createRes.statusCode, 201);

    const listRes = await app.inject({
      method: 'GET',
      url: '/api/booking/books',
    });
    assert.equal(listRes.statusCode, 200);
    const body = listRes.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.data.items));
    assert.equal(body.data.items.length, 1);
    assert.equal(body.data.items[0].title, 'Domain-Driven Design');
  });

  it('creates a member and rejects duplicate email via /api/members', async () => {
    const first = await app.inject({
      method: 'POST',
      url: '/api/members',
      payload: {
        name: 'Bob Souza',
        email: 'bob@example.com',
        phone: '11988887777',
      },
    });
    assert.equal(first.statusCode, 201);

    const duplicate = await app.inject({
      method: 'POST',
      url: '/api/members',
      payload: {
        name: 'Bob Duplicate',
        email: 'bob@example.com',
        phone: '11988887777',
      },
    });
    assert.equal(duplicate.statusCode, 400);
  });
});
