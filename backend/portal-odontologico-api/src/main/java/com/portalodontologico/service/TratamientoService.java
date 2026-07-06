package com.portalodontologico.service;

import com.portalodontologico.model.Tratamiento;
import com.portalodontologico.repository.TratamientoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TratamientoService {

    private final TratamientoRepository repository;

    public TratamientoService(TratamientoRepository repository) {
        this.repository = repository;
    }

    public List<Tratamiento> listar() {
        return repository.findAll();
    }

    public Tratamiento guardar(Tratamiento tratamiento) {
        return repository.save(tratamiento);
    }

    public Tratamiento actualizar(Long id, Tratamiento nuevo) {
        Tratamiento t = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tratamiento no encontrado"));

        t.setPaciente(nuevo.getPaciente());
        t.setOdontologo(nuevo.getOdontologo());
        t.setTipo(nuevo.getTipo());
        t.setFechaInicio(nuevo.getFechaInicio());
        t.setFechaFin(nuevo.getFechaFin());
        t.setEstado(nuevo.getEstado());
        t.setObservaciones(nuevo.getObservaciones());

        return repository.save(t);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}
