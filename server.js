import express from 'express';
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

app.get('/course', (req, res) => {
  res.send('CIS 131 - Exam 4');
});

const pets = [
 {id: 1, type: "dog", name: "Diesel" }, { id: 2, type: "cat", name: "Milo" }, { id: 3, type: "bird", name: "Sky" }
 ];

let pets_str = JSON.stringify(pets);
let pets_json = JSON.parse(pets_str);

app.get('/pets', (req, res) => {
  res.send(pets_json);
});

app.get('/pets/:id', (req, res) => {
  let x = []
  for (var i = 0; i < pets.length; i++)
  {
      if (pets[i].id == req.params.id)
      {
        console.log(pets[i])
        x.push(pets[i])
      }
  }
  res.send(x);
});


//forgot how to do this 

app.get('pets/search', (req, res) => {
  const string = req.query;
  res.send(pets[req.params] == string)
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
