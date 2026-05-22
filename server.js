// const express = require("express");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const cookieParser = require("cookie-parser");

// const connectDB = require("./config/db");

// dotenv.config();

// connectDB();

// const app = express();


// // Middleware
// app.use(express.json());

// app.use(cookieParser());

// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     credentials: true,
//   })
// );


// // Routes
// app.use("/api/auth", require("./routes/authRoutes"));


// // Test Route
// app.get("/", (req, res) => {
//   res.send("Server Running");
// });


// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server Running On Port ${PORT}`);
// }); 
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();


// ✅ Middleware
app.use(express.json());
app.use(cookieParser()); // 🍪 cookies enable

// ✅ CORS (cookies support ke liye important)
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, // 🍪 cookies allow frontend se
  })
);


// Routes
app.use("/api/auth", require("./routes/authRoutes"));


// Test Route
app.get("/", (req, res) => {
  res.send("Server Running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});