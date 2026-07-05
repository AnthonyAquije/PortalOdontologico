package com.portalodontologico.service;

import com.portalodontologico.model.Paciente;
import com.portalodontologico.repository.PacienteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PacienteService {

    private final PacienteRepository pacienteRepository;

    public PacienteService(PacienteRepository pacienteRepository) {
        this.pacienteRepository = pacienteRepository;
    }

    public List<Paciente> listar() {
        return pacienteRepository.findAll();
    }

    public Paciente guardar(Paciente paciente) {
        return pacienteRepository.save(paciente);
    }

    public Paciente actualizar(Long id, Paciente pacienteActualizado) {
        Paciente paciente = pacienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado"));

        paciente.setNombres(pacienteActualizado.getNombres());
        paciente.setApellidos(pacienteActualizado.getApellidos());
        paciente.setDni(pacienteActualizado.getDni());
        paciente.setTelefono(pacienteActualizado.getTelefono());
        paciente.setCorreo(pacienteActualizado.getCorreo());

        return pacienteRepository.save(paciente);
    }

    public void eliminar(Long id) {
        pacienteRepository.deleteById(id);
    }
}
