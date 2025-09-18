import request from "supertest";
import app from "../app";
import { connectDB } from "../config/db";
import mongoose from "mongoose";

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("POST /api/transcription", () => {
  it("should create transcription and return id", async () => {
    const res = await request(app)
      .post("/api/transcription")
      .send({ audioUrl: "https://example.com/sample.mp3" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  it("should return 400 if audioUrl is missing", async () => {
    const res = await request(app).post("/api/transcription").send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("audioUrl is required");
  });
});
