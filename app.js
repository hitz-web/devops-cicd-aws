import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>My DevOps Project</title>
      </head>
      <body style="font-family: Arial; text-align: center; padding: 80px;">
        <h1>CI/CD Pipeline Successfully Deployed!</h1>
        <p>Hosted on AWS EC2</p>
        <p>Automated using GitHub Actions</p>
        <p>DevOps Portfolio Project</p>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    application: "devops-cicd-aws"
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

export default app;