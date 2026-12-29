
import express from "express";

const app = express();

app.use(express.json());

// Homepage
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DevOps CI/CD Project</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: Arial, sans-serif;
            background: #101827;
            color: #ffffff;
          }

          .container {
            width: 90%;
            max-width: 650px;
            padding: 45px 30px;
            text-align: center;
            background: #1e293b;
            border: 1px solid #334155;
            border-radius: 16px;
          }

          h1 {
            color: #38bdf8;
            margin-bottom: 20px;
          }

          p {
            color: #cbd5e1;
            line-height: 1.7;
          }

          .status {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 18px;
            background: #064e3b;
            color: #6ee7b7;
            border-radius: 20px;
          }
        </style>
      </head>

      <body>
        <div class="container">
          <h1>CI/CD Pipeline Successfully Deployed!</h1>

          <p>Containerized with Docker</p>
          <p>Automated using GitHub Actions</p>
          <p>Node.js application with Express</p>
          <p>Automated testing using Supertest</p>

          <div class="status">
            Application Status: Running
          </div>
        </div>
      </body>
    </html>
  `);
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    application: "devops-cicd-aws"
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

export default app;
