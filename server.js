// Using Express to create the web server for this lab
const express = require("express");

// Using fs.promises to handle file reading in an async way
const fs = require("fs").promises;

// Creating the Express app
const app = express();

// Server will run on port 3000 unless another is set
const PORT = process.env.PORT || 3000;

// This helper function waits for given milliseconds 
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Function to format all HTML outputs in a consistent way
function formatHtml(title, output, bgColor = "#f0f0f0") {
  return (
    "<html>" +
      "<head><title>" + title + "</title></head>" +
      "<body style='font-family: Arial, sans-serif; text-align: center; padding: 40px;'>" +
        "<h1 style='color: #333;'>Lab 2 – Async Task Simulation</h1>" +
        "<h2>" + title + "</h2>" +
        "<h4>Output:</h4>" +
        "<div style='margin: 20px auto; padding: 15px; background: " + bgColor + "; width: 60%; border-radius: 5px;'>" +
          output +
        "</div>" +
      "</body>" +
    "</html>"
  );
}

// Route: Home Page
// This route shows a basic welcome message
app.get("/", (req, res) => {
  res.send(formatHtml("Home Page", "Server is running successfully.", "#e6f7ff"));
});


// Route: /callback
// Simulates an async task using callback (setTimeout)
// This one returns JSON because it represents an API call

app.get("/callback", (req, res) => {
  setTimeout(() => {
    res.json({ id: 1, name: "Jamil" });
  }, 1000);
});


// Route: /promise
// This one reads a file using .then() and .catch() promise syntax
app.get("/promise", (req, res) => {
  fs.readFile("data.txt", "utf8")
    .then((data) => {
      res.send(formatHtml("/promise Route", data, "#fffbe6"));
    })
    .catch(() => {
      res.status(500).send(formatHtml("Error", "Could not read data.txt", "#ffe6e6"));
    });
});


// Route: /async
// This version reads the same file using async/await
app.get("/async", async (req, res) => {
  try {
    const data = await fs.readFile("data.txt", "utf8");
    res.send(formatHtml("/async Route", data, "#f9f0ff"));
  } catch (err) {
    res.status(500).send(formatHtml("Error", "Could not read file using async/await", "#ffe6e6"));
  }
});


// Route: /file
// Here I used async/await again but with a different file (info.txt)
app.get("/file", async (req, res) => {
  try {
    const data = await fs.readFile("info.txt", "utf8");
    res.send(formatHtml("/file Route", data, "#e6ffe6"));
  } catch (err) {
    res.status(500).send(formatHtml("Error", "Failed to read info.txt", "#ffe6e6"));
  }
});


// Route: /chain
// Login - Fetch → Render. Each step waits before continuing.
app.get("/chain", async (req, res) => {
  try {
    await simulateDelay(1000);
    console.log("Step 1: Logged in");

    await simulateDelay(1000);
    console.log("Step 2: Data fetched");

    await simulateDelay(1000);
    console.log("Step 3: Page rendered");

    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify({
      steps: [
        "Login complete",
        "Fetched user data",
        "Rendered UI"
      ]
    }, null, 2));
  } catch (err) {
    res.status(500).json({ error: "An error occurred during async chaining." });
  }
});


// ----------------------------------------------------------
// Starting the server. It shows the message in terminal.
// ----------------------------------------------------------
app.listen(PORT, () => {
  console.log("Server is running at http://localhost:" + PORT);
});
