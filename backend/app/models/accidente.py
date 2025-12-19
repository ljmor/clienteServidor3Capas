"""
Modelo de dominio Accidente - Tier 3: Acceso a Datos
"""
from app.config.database import db

class Accidente(db.Model):
    """Modelo que representa un accidente de un empleado"""
    __tablename__ = 'accidentes'
    
    id = db.Column(db.Integer, primary_key=True)
    empleado_nombre = db.Column(db.String(100), nullable=False)
    tipo_accidente = db.Column(db.String(50), nullable=False)
    descripcion = db.Column(db.Text, nullable=True)
    fecha_incidente = db.Column(db.Date, nullable=False)
    ubicacion = db.Column(db.String(200), nullable=True)
    
    def to_dict(self):
        """Convierte el modelo a diccionario"""
        return {
            'id': self.id,
            'empleado_nombre': self.empleado_nombre,
            'tipo_accidente': self.tipo_accidente,
            'descripcion': self.descripcion,
            'fecha_incidente': self.fecha_incidente.isoformat() if self.fecha_incidente else None,
            'ubicacion': self.ubicacion
        }
    
    def __repr__(self):
        return f'<Accidente {self.id} - Empleado: {self.empleado_nombre}>'
