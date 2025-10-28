console.log(`heelo world`)

const express = require('express')
const app = express()
const port = 3000

// to support body in JSON format
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello Serhii!')
})

let animals = ['cats', 'tigers', 'wolves']

let tiger = {
    name: 'tiger',
    age: 12,
    lengthBody: '3m',
    weight: 150
}

app.get('/zoo/animals', (req, response) => {
    response.json(animals);
    // JSON 
    /*
        Javascript
        Serialization
        Object
        Notation
    */
});

app.post('/zoo/animals', (request, response) => {
    console.log(request.body)
    animals.push(request.body.newAnimal);
    response.status(201).send('added');
});

app.put('/zoo/animals/tigers', (request, response) => {
    tiger = request.body;
    response.send('updated');
});

app.delete('/zoo/animals/:animal', (request, response) => {
    let animalToDelete = request.params.animal;

    let deleteAnimalIndex = animals.findIndex(animal=>animal == animalToDelete);
    if (deleteAnimalIndex >= 0) {
        animals.splice(deleteAnimalIndex, 1);

        response.send('succesfully deleted');
    }
    else{
        /*

            https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
            Http Status Codes:
            200-299 - Good answer


        */
        response.status(404).send(`Not found`);
    }
});


app.get('/zoo/animals/tigers', (req, response) => {

    response.json(tiger)
});

// CRUD 
/*
    CRUD            Http Method
    C - create      POST
    R - read        GET
    U - update      PUT/PATCH
    D - delete      DELETE


*/

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
