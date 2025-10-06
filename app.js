// app.js - Servidor principal y configuración de Express
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en requests
app.use(bodyParser.json());

// Datos simulados (En un proyecto real usar base de datos)
let tasks = [];
let nextId = 1;

// Funciones auxiliares
function findTaskIndexById(id) {
  return tasks.findIndex(t => t.id === id);
}

// Rutas del API

/** 
 * Crear tarea
 * POST /tasks
 * body: { title, description, date, time, category }
 */
app.post('/tasks', (req, res) => {
  const { title, description, date, time, category } = req.body;
  if (!title || !date || !time) {
    return res.status(400).json({ message: 'Faltan campos obligatorios: title, date, time' });
  }
  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    date,
    time,
    category: category || '',
    completed: false,
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

/**
 * Obtener todas las tareas
 * GET /tasks
 */
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

/**
 * Obtener tarea por ID
 * GET /tasks/:id
 */
app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });
  res.json(task);
});

/**
 * Actualizar tarea por ID
 * PUT /tasks/:id
 * body: campos a actualizar
 */
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = findTaskIndexById(id);
  if (index === -1) return res.status(404).json({ message: 'Tarea no encontrada' });

  const updatedFields = req.body;
  tasks[index] = { ...tasks[index], ...updatedFields };
  res.json(tasks[index]);
});

/**
 * Eliminar tarea por ID
 * DELETE /tasks/:id
 */
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = findTaskIndexById(id);
  if (index === -1) return res.status(404).json({ message: 'Tarea no encontrada' });

  tasks.splice(index, 1);
  res.status(204).send();
});

/**
 * Listar tareas por fecha
 * GET /tasks?date=YYYY-MM-DD
 */
app.get('/tasks-by-date', (req, res) => {
  const dateQuery = req.query.date;
  if (!dateQuery) return res.status(400).json({ message: 'Se requiere el parámetro date' });

  const filteredTasks = tasks.filter(t => t.date === dateQuery);
  res.json(filteredTasks);
});

/**
 * Marcar tarea como completada
 * POST /tasks/:id/complete
 */
app.post('/tasks/:id/complete', (req, res) => {
  const id = parseInt(req.params.id);
  const index = findTaskIndexById(id);
  if (index === -1) return res.status(404).json({ message: 'Tarea no encontrada' });

  tasks[index].completed = true;
  res.json(tasks[index]);
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
