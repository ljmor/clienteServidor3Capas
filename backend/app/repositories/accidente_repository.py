"""
Repositorio de Accidente - Tier 3: Acceso a Datos
Encapsula todas las operaciones de acceso a datos para Accidente
"""
from app.config.database import db
from app.models.accidente import Accidente

class AccidenteRepository:
    """Repositorio para operaciones CRUD de Accidente"""
    
    @staticmethod
    def get_all():
        """Obtiene todos los accidentes"""
        return Accidente.query.all()
    
    @staticmethod
    def get_by_id(accidente_id):
        """Obtiene un accidente por su ID"""
        return Accidente.query.get(accidente_id)
    
    @staticmethod
    def create(accidente_data):
        """Crea un nuevo accidente"""
        accidente = Accidente(
            empleado_nombre=accidente_data['empleado_nombre'],
            tipo_accidente=accidente_data['tipo_accidente'],
            descripcion=accidente_data.get('descripcion'),
            fecha_incidente=accidente_data['fecha_incidente'],
            ubicacion=accidente_data.get('ubicacion')
        )
        db.session.add(accidente)
        db.session.commit()
        return accidente
    
    @staticmethod
    def update(accidente_id, accidente_data):
        """Actualiza un accidente existente"""
        accidente = AccidenteRepository.get_by_id(accidente_id)
        if not accidente:
            return None
        
        accidente.empleado_nombre = accidente_data.get('empleado_nombre', accidente.empleado_nombre)
        accidente.tipo_accidente = accidente_data.get('tipo_accidente', accidente.tipo_accidente)
        accidente.descripcion = accidente_data.get('descripcion', accidente.descripcion)
        # La conversión de fecha se asume manejada en el Service
        if 'fecha_incidente' in accidente_data:
            accidente.fecha_incidente = accidente_data['fecha_incidente']
        accidente.ubicacion = accidente_data.get('ubicacion', accidente.ubicacion)
        
        db.session.commit()
        return accidente
    
    @staticmethod
    def delete(accidente_id):
        """Elimina un accidente"""
        accidente = AccidenteRepository.get_by_id(accidente_id)
        if not accidente:
            return False
        
        db.session.delete(accidente)
        db.session.commit()
        return True
