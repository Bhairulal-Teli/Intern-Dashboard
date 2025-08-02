const express = require('express');
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const app = express();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const internData = {
  name: "Bhairulal Teli",
  referralCode: "bhairulal2025",
  totalRaised: 5200,
  rewards: ["Bronze Badge", "T-shirt", "Certificate"],
  recentDonations: [
    { donor: "Aman", amount: 500, date: "2025-07-30" },
    { donor: "Guru", amount: 1000, date: "2025-07-28" },
    { donor: "Gourav", amount: 200, date: "2025-07-25" }
  ]
};

const leaderboard = [
  { name: "Gourav", totalRaised: 7500 },
  { name: "Bhairulal Teli", totalRaised: 5200 },
  { name: "Aman", totalRaised: 4200 },
  { name: "Kushwaha", totalRaised: 3500 },
  { name: "Parth", totalRaised: 2900 }
];

app.get("/", (req,res) => {
  res.render("login.ejs");
})

app.post("/dashboard",(req,res) => {
  res.render("index.ejs",{internData, leaderboard});
})

app.listen(1000, (req,res) => {
    console.log("working");
})