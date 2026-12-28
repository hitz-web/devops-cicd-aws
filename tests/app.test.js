
import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";

test("Homepage should return status 200", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.match(response.text, /CI\/CD Pipeline Successfully Deployed/);
});

test("Health endpoint should return healthy status", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "healthy");
  assert.equal(response.body.application, "devops-cicd-aws");
});

test("Unknown route should return 404", async () => {
  const response = await request(app).get("/unknown");

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Route not found");
});
