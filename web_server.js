const express = require('express');
const app = express();
const path = require('path');
const cors = require('cors');
const corsOptions = require('./config/corsOptions')
const { logger } = require('./middleware/logEvents')
const errorHandler = require('./middleware/errorHandler')
const PORT = process.env.PORT || 8080;

//custom middleware
// app.use((req, res, next) => {
//     logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, 'reqLog.txt')
//     console.log(`${req.method} ${req.path}`)
// })
// app.use(logger)
// app.use(cors()) to give access globaly it's not the correct way

app.use(cors(corsOptions))

//built-in middlewares
app.use(express.urlencoded({extended:false})) //form data
app.use(express.json()) // backend json data
app.use('/', express.static(path.join(__dirname, './public'))) //to give access to the client to see static file's
app.use('/subdir', express.static(path.join(__dirname, './public')))

app.use('/', require('./routes/root'))
app.use('/subdir', require('./routes/subdir'))
app.use('/employees', require('./routes/api/employees'))

app.get('/', (req, res) =>{
    // res.send("Hi everyone")
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
})

app.get('/hello(.html)?', (req, res, next) =>{
    console.log('trying to load hello.html')
    next()
}, (req, res) => {
    res.send('hey coders!')
})

const one = (req, res, next) => {
    console.log('one')
    next()
}
const two = (req, res, next) => {
    console.log('two')
    next()
}
const three = (req, res, next) => {
    console.log('three')
    res.send('Finished!')
}

app.get('/chain(.html)?', [one, two, three])

// app.get('/*', (req, res) =>{
//     res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
// })

// to handle all type of errors like GET, POST, PATCH, PUT
app.all('*', (req, res) => {
    res.status(404);
    if(req.accepts('html')){
        res.sendFile(path.join(__dirname, 'views', '404.html'));
    } else if(req.accepts('json')) {
        res.json({"error": "404 Not Found"});
    } else {
        res.type(txt).send("404 Not Found");
    }
})

app.use(errorHandler)

app.listen(PORT, () => console.log(`server running on port ${PORT}`))