"use strict";

// Postman examples for auth routes (base URL: http://localhost:3000)
// Headers: Content-Type: application/json
//
// 1) Register
// POST /register
// Body (raw JSON):
// {
//   "name": "Test User",
//   "email": "testuser@example.com",
//   "password": "test1"
// }
// Notes: password must be 4-8 chars and include at least one letter and one number.
//
// 2) Verify OTP (after register; OTP is logged in server console)
// POST /verify-otp
// Body (raw JSON):
// {
//   "email": "testuser@example.com",
//   "otp": "123456"
// }
//
// 3) Login (after email verification)
// POST /login
// Body (raw JSON):
// {
//   "email": "testuser@example.com",
//   "password": "test1"
// }
//
// Add data setup logic below if you want to seed the DB automatically.
