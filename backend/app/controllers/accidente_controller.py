"""
Controlador de Accidente - Tier 2: Lógica de Negocio (MVC)
Maneja las peticiones HTTP relacionadas con Accidente
"""
from flask import Blueprint, request, jsonify
from app.services.accidente_service import AccidenteService

accidente_bp = Blueprint('accidente', __name__, url_prefix='/api/accidentes')

@accidente_bp.route('', methods=['GET'])
def get_all_accidentes():
    """Obtiene todos los accidentes"""
    try:
        accidentes = AccidenteService.get_all_accidentes()
        return jsonify([accidente.to_dict() for accidente in accidentes]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@accidente_bp.route('/<int:accidente_id>', methods=['GET'])
def get_accidente(accidente_id):
    """Obtiene un accidente por ID"""
    try:
        accidente = AccidenteService.get_accidente_by_id(accidente_id)
        if not accidente:
            return jsonify({'error': 'Accidente no encontrado'}), 404
        return jsonify(accidente.to_dict()), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@accidente_bp.route('', methods=['POST'])
def create_accidente():
    """Crea un nuevo accidente"""
    try:
        data = request.get_json()
        accidente = AccidenteService.create_accidente(data)
        return jsonify(accidente.to_dict()), 201
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@accidente_bp.route('/<int:accidente_id>', methods=['PUT'])
def update_accidente(accidente_id):
    """Actualiza un accidente"""
    try:
        data = request.get_json()
        accidente = AccidenteService.update_accidente(accidente_id, data)
        if not accidente:
            return jsonify({'error': 'Accidente no encontrado'}), 404
        return jsonify(accidente.to_dict()), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@accidente_bp.route('/<int:accidente_id>', methods=['DELETE'])
def delete_accidente(accidente_id):
    """Elimina un accidente"""
    try:
        result = AccidenteService.delete_accidente(accidente_id)
        if not result:
            return jsonify({'error': 'Accidente no encontrado'}), 404
        return jsonify({'message': 'Accidente eliminado correctamente'}), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500
