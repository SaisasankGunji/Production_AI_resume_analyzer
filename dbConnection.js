const mongoose = require("mongoose");

require("dotenv").config();
mongoose
  .connect(
    "mongodb+srv://saisasnkgunji_db_user:Ic8TqrHBjR2H1rtb@cluster-for-ai-resume-a.ep9kv1p.mongodb.net/?appName=Cluster-for-AI-resume-analyzer",
  )
  .then((res) => console.log("Database connected succesfully"))
  .catch((err) => console.log(`Database connection failed due to ${err}`));
