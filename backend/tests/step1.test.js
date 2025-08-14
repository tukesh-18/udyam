const request = require('supertest');
const app = require('../server');

describe("POST /api/submit-step1", () => {

  it("should return 400 if Aadhaar is missing", async () => {
    const res = await request(app)
      .post("/api/submit-step1")
      .send({ "ctl00$ContentPlaceHolder1$txtownername": "John Doe" }); // Aadhaar missing

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("should return 200 for valid submission", async () => {
    const res = await request(app)
      .post("/api/submit-step1")
      .send({ 
        "ctl00$ContentPlaceHolder1$txtadharno": "123456789012", 
        "ctl00$ContentPlaceHolder1$txtownername": "John Doe" 
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.step1Id).toBeDefined();
  });

});
