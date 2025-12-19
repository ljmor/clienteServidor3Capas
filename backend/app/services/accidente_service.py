"""
Servicio de Accidente - Tier 2: Lógica de Negocio
Contiene la lógica de negocio y validaciones para Accidente
"""
from datetime import datetime
from app.repositories.accidente_repository import AccidenteRepository

class AccidenteService:
    """Servicio que contiene la lógica de negocio para Accidente"""
    
    @staticmethod
    def get_all_accidentes():
        """Obtiene todos los accidentes"""
        return AccidenteRepository.get_all()
    
    @staticmethod
    def get_accidente_by_id(accidente_id):
        """Obtiene un accidente por ID"""
        return AccidenteRepository.get_by_id(accidente_id)
    
    @staticmethod
    def create_accidente(accidente_data):
        """Crea un nuevo accidente con validaciones"""
        # Validaciones de negocio
        errors = []
        
        if not accidente_data.get('empleado_nombre') or len(accidente_data['empleado_nombre'].strip()) == 0:
            errors.append('El nombre del empleado es requerido')
        
        if not accidente_data.get('tipo_accidente') or len(accidente_data['tipo_accidente'].strip()) == 0:
            errors.append('El tipo de accidente es requerido')
        
        if not accidente_data.get('fecha_incidente'):
            errors.append('La fecha del incidente es requerida')
        else:
            # Parse date string to object
            try:
                accidente_data['fecha_incidente'] = datetime.strptime(accidente_data['fecha_incidente'], '%Y-%m-%d').date()
            except ValueError:
                errors.append('Formato de fecha inválido (use YYYY-MM-DD)')
        
        if errors:
            raise ValueError('; '.join(errors))
        
        return AccidenteRepository.create(accidente_data)
    
    @staticmethod
    def update_accidente(accidente_id, accidente_data):
        """Actualiza un accidente con validaciones"""
        accidente = AccidenteRepository.get_by_id(accidente_id)
        if not accidente:
            raise ValueError('Accidente no encontrado')
        
        if 'fecha_incidente' in accidente_data:
            try:
                accidente_data['fecha_incidente'] = datetime.strptime(accidente_data['fecha_incidente'], '%Y-%m-%d').date()
            except ValueError:
                raise ValueError('Formato de fecha inválido (use YYYY-MM-DD)')
        
        return AccidenteRepository.update(accidente_id, accidente_data)
    
    @staticmethod
    def delete_accidente(accidente_id):
        """Elimina un accidente"""
        accidente = AccidenteRepository.get_by_id(accidente_id)
        if not accidente:
            raise ValueError('Accidente no encontrado')
        
        return AccidenteRepository.delete(accidente_id)
