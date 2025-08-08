   const express = require('express');
   const helmet = require('helmet');
   const cors = require('cors');
   const todoRoutes = require('../routes/todo.routes');
   const userRoutes = require('../routes/user.routes');

   const app = express();

   app.use(helmet());
   app.use(cors());
   app.use(express.json());

   app.use('/api/todo', todoRoutes);
   app.use('/api/user', userRoutes);


  

   module.exports = app;