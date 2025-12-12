require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./Routes/auth.Routes.js");
const adminRoutes = require("./Routes/admin.Route.js")
const ownerRoutes = require("./Routes/owner.Route.js")
const userRoutes = require("./Routes/user.Route.js");
const { verifyToken, allowRoles } = require("./Middleware/auth.middleware.js");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/admin", verifyToken , allowRoles("ADMIN"), adminRoutes);
app.use("/auth", authRoutes);
app.use("/owner", verifyToken , allowRoles("OWNER"), ownerRoutes)
app.use("/users",verifyToken, allowRoles("USER") ,userRoutes)


app.get("/", (req, res) => {
  res.send("Backend Running with MySQL...");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
