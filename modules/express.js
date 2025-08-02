// depois de instalado o express importa ele e add a uma variavel express
const express = require('express')
// importa o usermodel
const UserModel = require('../src/models/user.model')


// coloca o express em um obj app
const app = express();

app.use(express.json());

// // chama o express
// app.get('/home', (req, res) => {
//     res.contentType('application/html')
//     res.status(200).send('</h1>Hello Word</h1>');
// })

// cria a engine do ejs
app.set('view engine','ejs');
// mostra o caminho das views
app.set('views', './src/views');
// end point para visualização das views
app.get('/views/users', async(req, res) => {
    const users = await UserModel.find({})
    res.render('index', { users });
})


// um midleware para guardar informações da requisição ela é executada antes de qualquer requisição
app.use((req, res, next) => {
    console.log(`Request Type: ${req.method}`);
    console.log(`Content Type: ${req.headers['content-type']}`);
    console.log(`date: ${new Date()}`);
    next();
})

//Busca todos os usuarios do banco
app.get('/users', async (req, res) => {
    try {
        const user = await UserModel.find({});
        res.status(200).json(user)
    }catch (error) {
        return res.status(500).send(error.message)
    }
});

// pega apenas un determinado usuario pelo id
app.get('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const user = await UserModel.findById(id);
        return res.status(200).json(user);        
    }catch (error) {
        return res.status(500).send(error.message)
    }
});

//  adiciona o usuario no banco de dados
app.post('/users', async (req, res) => {
    try{
        const user = await UserModel.create(req.body);
        res.status(201).json(user);
    }catch (error) {
        res.status(500).send(error.message)
    }
});

// atualizar usuarios
app.patch("/users/:id", async (req, res) => {
    try{
        const id = req.params.id
        const user = await UserModel.findByIdAndUpdate(id, req.body, {new: true})
        res.status(200).json(user);
    }catch (error) {
        res.status(500).send(error.message)
    }
});

// para deletar os usuários

app.delete("/users/:id", async (req, res) => {
    try{
        const id = req.params.id
        const user = await UserModel.findByIdAndDelete(id)
        res.status(200).json(user);
    }catch (error){
        res.status(500).send(error.message)
    }
})

const port = 8080;

app.listen(port,() => console.log(`rodando com Express na porta ${port}`))