import express from 'express';
import mysql from 'mysql';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:"",
    database: 'empleados_crud'
});

//consultas a bases de datos
app.post("/create", (req, res) => {
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const ocupacion = req.body.ocupacion;
    const anios = req.body.anios;

    const consulta = 'INSERT INTO empleados (nombre, edad, pais, ocupacion, anios) VALUES (?, ?, ?, ?, ?)';
    db.query(consulta, [nombre, edad, pais, ocupacion, anios], (error) => {
        if (error) {
            console.log('Error al insertar el empleado:', error);
            res.status(500).send('Error al insertar el empleado');
        } else {
            console.log('Registro actualizado exitosamente');
            res.send('Registro acrualizao exitosamente');
        }
    });
    // Make sure your empleados table has 'id' as AUTO_INCREMENT PRIMARY KEY
    // Example SQL to set this 

});

//actuaalizar bd
app.put("/update", (req, res) => {
    const id = req.body.id;
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const ocupacion = req.body.ocupacion;
    const anios = req.body.anios;

    const consulta = 'UPDATE empleados set nombre = ?, edad = ?, pais = ?, ocupacion = ?, anios = ? WHERE id = ?';
    db.query(consulta, [nombre, edad, pais, ocupacion, anios, id], (error) => {
        if (error) {
            console.log('Error al insertar el empleado:', error);
            res.status(500).send('Error al insertar el empleado');
        } else {
            console.log('Empleado insertado correctamente');
            res.send('Empleado insertado correctamente');
        }
    });
    // Make sure your empleados table has 'id' as AUTO_INCREMENT PRIMARY KEY
    // Example SQL to set this 

});

app.get("/empleados", (req, res) => {
    const consulta = 'SELECT * FROM empleados';
    db.query(consulta, (error, resultados) => {
        if (error) {
            console.log('Error al obtener los empleados:', error);
            res.status(500).send('Error al obtener los empleados');
        } else {
            res.json(resultados);
        }
    });
});

app.delete('/empleados/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM empleados WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar empleado:', err);
      res.status(500).send('Error al eliminar empleado');
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).send('Empleado no encontrado');
      return;
    }
    res.send('Empleado eliminado con éxito');
  });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
