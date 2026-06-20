const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Workshop API is running...");
});

// enquiry route
app.post("/api/enquiry", (req, res) => {
  const { name, email, phone } = req.body;

  // required field validation
  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Registration successful",
    data: {
      name,
      email,
      phone,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});