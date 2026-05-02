//URL Shortening Service.......

//Build a URL shortening service using EXpress and MongoDB.

// POST/shortUrl Accept a long URL and return a shortened URL.
// GET/:shortId Redirect to the original URL and increment access count.
// PATCH/:shortId Allow updating the long URL or access count.


const express=require("express");
const mongoose=require("mongoose");

const app=express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/shortService");

const Url=mongoose.model("Url", {
    shortId: String,
    longUrl: String,
    clicks: Number
});

app.post("/shortUrl", async (req, res) => {
    const id = Date.now().toString();

    await Url.create({ shortId: id, longUrl: req.body.url, clicks: 0 });

    res.send(id);
});

app.get("/:shortId", async(req,res)=>{
    const data = await Url.findOne({ shortId: req.params.shortId });

    if (!data) return res.send("not found");

    data.clicks++;
    await data.save();

    res.redirect(data.longUrl);
});

app.patch("/:shortId", async(req,res)=>{
    await Url.updateOne(
    { shortId: req.params.shortId },
    {

        longUrl: req.body.url,
        clicks: req.body.clicks
    }
    );

    res.send("updated");
});

app.listen(3000,()=> console.log("Server is running"));