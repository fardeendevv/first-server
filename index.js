import  express  from "express";



app.get("/weather", (req, res) => {
    res.send("yes today is 30 degree")
});

const app = express();
app.listen(800, () => {
    console.log("server is running")
});