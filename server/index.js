const mongoose = require('mongoose');
const express = require('express');
const env = require('dotenv');
const cors = require('cors');
const { TodoModel } = require('./Models/do.model');
env.config();
const app = express();
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('db connected'))
    .catch(() => console.log('cannot connect'))


const PORT = process.env.PORT || 3003;

app.post('/add', (req, res) => {
    const task = req.body.task;
    TodoModel.create({
        task
    }).then(result => res.json(result))
        .catch(err => res.json(err));
});

app.get('/get', (req, res) => {
    TodoModel.find()
        .then(result => res.json(result))
        .catch(err => res.json(err));
})

app.patch('/completed/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const task = await TodoModel.findById(id);
        if (!task) {
            res.status(500).json({ error: 'task not found' });
        }
        task.completed = !task.completed;
        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.patch('/allCheck', async (req, res) => {
    try {
        const updated = await TodoModel.updateMany({}, { completed: true });
        res.status(200).json({ message: 'All tasks are marked as completed', updated });
    } catch (error) {
        console.error(error);
    }
});

app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    TodoModel.deleteOne({ _id: id })
        .then(result => res.json(result))
        .catch(err => res.json(err));
})

app.delete('/deleteAll', async (req, res) => {
    try {
        const deleted = await TodoModel.deleteMany();
        res.status(200).json({ message: 'All tasks are deleted', deleted });
    } catch (error) {
        console.error(error);
    }
});

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
});

