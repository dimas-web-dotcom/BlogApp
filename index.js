import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let arrayData = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.post('/submit', (req, res) => {
    let name = req.body['name'];
    let email = req.body['email'];
    let comment = req.body['comment']; 

    arrayData.push({
        Id : arrayData.length,
        Name : name,
        Email : email,
        Msg : comment
    });
    res.render('page.ejs', {arrayData : arrayData});
});

app.post('/delete/:Id', (req, res) => {
    const id = parseInt(req.params.Id);
    arrayData = arrayData.filter(data => data.Id !== id);  
    res.render('page.ejs', {arrayData}); 
});

app.listen(port, ()=> {
    console.log(`app is running on port ${port}`);
});

