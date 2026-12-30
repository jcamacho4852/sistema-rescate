const Rescate = require('../models/Rescate');

// GET /rescates - Listar todos los casos
exports.obtenerRescates = async (req, res) => {
  try {
    const rescates = await Rescate.find().sort({ createdAt: -1 });
    res.status(200).json(rescates);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los rescates', error: error.message });
  }
};

// GET /rescates/:id - Obtener un caso específico
exports.obtenerRescatePorId = async (req, res) => {
  try {
    const rescate = await Rescate.findById(req.params.id);
    if (!rescate) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }
    res.status(200).json(rescate);
  } catch (error) {
    res.status(400).json({ mensaje: 'ID inválido o error en la consulta', error: error.message });
  }
};

// POST /rescates - Registrar un nuevo animal rescatado
exports.crearRescate = async (req, res) => {
  try {
    const { titulo, descripcion, categoria, urgencia, estado } = req.body;
    const nuevoRescate = new Rescate({
      titulo,
      descripcion,
      categoria,
      urgencia,
      estado
    });
    const rescateGuardado = await nuevoRescate.save();
    res.status(201).json(rescateGuardado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear el registro', error: error.message });
  }
};

// PUT /rescates/:id - Actualizar estado o detalles de un expediente
exports.actualizarRescate = async (req, res) => {
  try {
    const rescateActualizado = await Rescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: 'after', runValidators: true }
    );
    if (!rescateActualizado) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }
    res.status(200).json(rescateActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el registro', error: error.message });
  }
};

// DELETE /rescates/:id - Eliminar un registro
exports.eliminarRescate = async (req, res) => {
  try {
    const rescateEliminado = await Rescate.findByIdAndDelete(req.params.id);
    if (!rescateEliminado) {
      return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    }
    res.status(200).json({ mensaje: 'Registro eliminado correctamente', data: rescateEliminado });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al eliminar el registro', error: error.message });
  }
};