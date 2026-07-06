package com.portalodontologico.service;

import com.portalodontologico.model.HistorialClinico;
import com.portalodontologico.repository.HistorialClinicoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HistorialClinicoService {

    private final HistorialClinicoRepository repository;

    public HistorialClinicoService(HistorialClinicoRepository repository) {
        this.repository = repository;
    }

    public List<HistorialClinico> listar() {
        return repository.findAll();
    }

    public HistorialClinico guardar(HistorialClinico historial) {
        return repository.save(historial);
    }

    public HistorialClinico actualizar(Long id, HistorialClinico nuevo) {
        HistorialClinico h = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Historial no encontrado"));

        h.setPaciente(nuevo.getPaciente());
        h.setOdontologo(nuevo.getOdontologo());
        h.setFecha(nuevo.getFecha());
        h.setDiagnostico(nuevo.getDiagnostico());
        h.setTratamiento(nuevo.getTratamiento());
        h.setObservaciones(nuevo.getObservaciones());

        return repository.save(h);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}
