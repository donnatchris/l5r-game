import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication({ bodyParser: false });
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('mounts Better Auth and returns no session for anonymous visitors', () => {
    return request(app.getHttpServer())
      .get('/api/auth/get-session')
      .expect(200, 'null');
  });

  it('returns only public authentication settings', () => {
    return request(app.getHttpServer())
      .get('/api/auth-settings')
      .expect(200)
      .expect((response) => {
        expect(response.body).toEqual({
          google: expect.any(Boolean),
          discord: expect.any(Boolean),
          passwordReset: expect.any(Boolean),
        });
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
