/**
 * Vista de Accidentes - Tier 1: Presentacion (MVC View)
 * Componente React que representa la vista de gestion de accidentes de empleados
 * Registra siniestros: danos a propiedad o lesiones sufridas por empleados
 */
import React, { useState, useEffect } from 'react';
import { accidentesAPI, empleadosAPI } from '../services/api';

const AccidenteView = () => {
  const [accidentes, setAccidentes] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    empleado_id: '',
    fecha: '',
    tipo_accidente: '',
    descripcion: '',
    gravedad: '',
    estado: 'reportado',
  });

  const tiposAccidente = [
    { value: 'dano_propiedad', label: 'Dano a Propiedad' },
    { value: 'lesion_leve', label: 'Lesion Leve' },
    { value: 'lesion_grave', label: 'Lesion Grave' },
    { value: 'incidente_quimico', label: 'Incidente con Quimicos' },
    { value: 'caida', label: 'Caida' },
    { value: 'otro', label: 'Otro' },
  ];

  const gravedades = [
    { value: 'leve', label: 'Leve' },
    { value: 'moderado', label: 'Moderado' },
    { value: 'grave', label: 'Grave' },
  ];

  const estados = [
    { value: 'reportado', label: 'Reportado' },
    { value: 'en_investigacion', label: 'En Investigacion' },
    { value: 'resuelto', label: 'Resuelto' },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [accidentesRes, empleadosRes] = await Promise.all([
        accidentesAPI.getAll(),
        empleadosAPI.getAll(),
      ]);
      setAccidentes(accidentesRes.data);
      setEmpleados(empleadosRes.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar datos');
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
        ...formData,
        empleado_id: parseInt(formData.empleado_id),
      };

      if (editingId) {
        await accidentesAPI.update(editingId, dataToSend);
        setSuccess('Accidente actualizado correctamente');
      } else {
        await accidentesAPI.create(dataToSend);
        setSuccess('Accidente registrado correctamente');
      }

      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar accidente');
    }
  };

  const handleEdit = (accidente) => {
    setEditingId(accidente.id);
    setFormData({
      empleado_id: accidente.empleado_id.toString(),
      fecha: accidente.fecha,
      tipo_accidente: accidente.tipo_accidente,
      descripcion: accidente.descripcion,
      gravedad: accidente.gravedad,
      estado: accidente.estado,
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
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al eliminar accidente');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      empleado_id: '',
      fecha: '',
      tipo_accidente: '',
      descripcion: '',
      gravedad: '',
      estado: 'reportado',
    });
  };

  const getEmpleadoNombre = (empleadoId) => {
    const empleado = empleados.find((e) => e.id === empleadoId);
    return empleado ? `${empleado.nombre} ${empleado.apellido}` : 'Desconocido';
  };

  const getTipoAccidenteLabel = (tipo) => {
    const found = tiposAccidente.find((t) => t.value === tipo);
    return found ? found.label : tipo;
  };

  const getGravedadLabel = (gravedad) => {
    const found = gravedades.find((g) => g.value === gravedad);
    return found ? found.label : gravedad;
  };

  const getEstadoLabel = (estado) => {
    const found = estados.find((e) => e.value === estado);
    return found ? found.label : estado;
  };

  const getGravedadClass = (gravedad) => {
    switch (gravedad) {
      case 'leve':
        return { backgroundColor: '#27ae60', color: 'white', padding: '3px 8px', borderRadius: '4px' };
      case 'moderado':
        return { backgroundColor: '#f39c12', color: 'white', padding: '3px 8px', borderRadius: '4px' };
      case 'grave':
        return { backgroundColor: '#e74c3c', color: 'white', padding: '3px 8px', borderRadius: '4px' };
      default:
        return {};
    }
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
            <label>Empleado:</label>
            <select
              name="empleado_id"
              value={formData.empleado_id}
              onChange={handleInputChange}
              required
            >
              <option value="">Seleccione un empleado</option>
              {empleados.map((empleado) => (
                <option key={empleado.id} value={empleado.id}>
                  {empleado.nombre} {empleado.apellido} - {empleado.cargo}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Fecha del Accidente:</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Tipo de Accidente:</label>
            <select
              name="tipo_accidente"
              value={formData.tipo_accidente}
              onChange={handleInputChange}
              required
            >
              <option value="">Seleccione el tipo</option>
              {tiposAccidente.map((tipo) => (
                <option key={tipo.value} value={tipo.value}>
                  {tipo.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Descripcion:</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              required
              placeholder="Describa detalladamente lo ocurrido..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Gravedad:</label>
            <select
              name="gravedad"
              value={formData.gravedad}
              onChange={handleInputChange}
              required
            >
              <option value="">Seleccione la gravedad</option>
              {gravedades.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Estado:</label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleInputChange}
              required
            >
              {estados.map((e) => (
                <option key={e.value} value={e.value}>
                  {e.label}
                </option>
              ))}
            </select>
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
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Descripcion</th>
              <th>Gravedad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {accidentes.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center' }}>
                  No hay accidentes registrados
                </td>
              </tr>
            ) : (
              accidentes.map((accidente) => (
                <tr key={accidente.id}>
                  <td>{accidente.id}</td>
                  <td>{getEmpleadoNombre(accidente.empleado_id)}</td>
                  <td>{accidente.fecha}</td>
                  <td>{getTipoAccidenteLabel(accidente.tipo_accidente)}</td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {accidente.descripcion}
                  </td>
                  <td>
                    <span style={getGravedadClass(accidente.gravedad)}>
                      {getGravedadLabel(accidente.gravedad)}
                    </span>
                  </td>
                  <td>{getEstadoLabel(accidente.estado)}</td>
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
