/**
 * Vista de Accidentes - Tier 1: Presentacion (MVC View)
 * Componente React que representa la vista de gestion de accidentes de empleados
 * Registra siniestros: danos a propiedad o lesiones sufridas por empleados
 */
import React, { useState, useEffect } from 'react';
import { accidentesAPI } from '../services/api';

const AccidenteView = () => {
  const [accidentes, setAccidentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    empleado_nombre: '',
    tipo_accidente: '',
    fecha_incidente: '',
    descripcion: '',
    ubicacion: '',
  });

  const tiposAccidenteSugeridos = [
    'Laboral',
    'Dano Material',
    'Caida',
    'Lesion Leve',
    'Lesion Grave',
    'Incidente con Quimicos',
    'Otro',
  ];

  useEffect(() => {
    loadAccidentes();
  }, []);

  const loadAccidentes = async () => {
    try {
      setLoading(true);
      const response = await accidentesAPI.getAll();
      setAccidentes(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar accidentes');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      setSuccess(null);

      const dataToSend = {
        empleado_nombre: formData.empleado_nombre,
        tipo_accidente: formData.tipo_accidente,
        fecha_incidente: formData.fecha_incidente,
        descripcion: formData.descripcion || null,
        ubicacion: formData.ubicacion || null,
      };

      if (editingId) {
        await accidentesAPI.update(editingId, dataToSend);
        setSuccess('Accidente actualizado correctamente');
      } else {
        await accidentesAPI.create(dataToSend);
        setSuccess('Accidente registrado correctamente');
      }

      resetForm();
      loadAccidentes();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar accidente');
    }
  };

  const handleEdit = (accidente) => {
    setEditingId(accidente.id);
    setFormData({
      empleado_nombre: accidente.empleado_nombre,
      tipo_accidente: accidente.tipo_accidente,
      fecha_incidente: accidente.fecha_incidente,
      descripcion: accidente.descripcion || '',
      ubicacion: accidente.ubicacion || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Esta seguro de eliminar este registro de accidente?')) {
      return;
    }

    try {
      setError(null);
      await accidentesAPI.delete(id);
      setSuccess('Accidente eliminado correctamente');
      loadAccidentes();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al eliminar accidente');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      empleado_nombre: '',
      tipo_accidente: '',
      fecha_incidente: '',
      descripcion: '',
      ubicacion: '',
    });
  };

  if (loading) {
    return <div className="loading">Cargando accidentes...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h2>{editingId ? 'Editar Accidente' : 'Registrar Nuevo Accidente'}</h2>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del Empleado:</label>
            <input
              type="text"
              name="empleado_nombre"
              value={formData.empleado_nombre}
              onChange={handleInputChange}
              required
              placeholder="Ej: Juan Perez"
            />
          </div>

          <div className="form-group">
            <label>Tipo de Accidente:</label>
            <input
              type="text"
              name="tipo_accidente"
              value={formData.tipo_accidente}
              onChange={handleInputChange}
              required
              list="tipos-accidente"
              placeholder="Ej: Laboral, Dano Material"
            />
            <datalist id="tipos-accidente">
              {tiposAccidenteSugeridos.map((tipo) => (
                <option key={tipo} value={tipo} />
              ))}
            </datalist>
          </div>

          <div className="form-group">
            <label>Fecha del Incidente:</label>
            <input
              type="date"
              name="fecha_incidente"
              value={formData.fecha_incidente}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Descripcion:</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              placeholder="Describa detalladamente lo ocurrido..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Ubicacion:</label>
            <input
              type="text"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleInputChange}
              placeholder="Ej: Edificio A, Planta 2"
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Actualizar' : 'Registrar'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Registro de Accidentes</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Empleado</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Descripcion</th>
              <th>Ubicacion</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {accidentes.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No hay accidentes registrados
                </td>
              </tr>
            ) : (
              accidentes.map((accidente) => (
                <tr key={accidente.id}>
                  <td>{accidente.id}</td>
                  <td>{accidente.empleado_nombre}</td>
                  <td>{accidente.tipo_accidente}</td>
                  <td>{accidente.fecha_incidente}</td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {accidente.descripcion || '-'}
                  </td>
                  <td>{accidente.ubicacion || '-'}</td>
                  <td>
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEdit(accidente)}
                      style={{ marginRight: '5px' }}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(accidente.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccidenteView;
