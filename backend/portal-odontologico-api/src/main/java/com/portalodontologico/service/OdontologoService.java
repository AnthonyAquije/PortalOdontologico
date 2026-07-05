package com.portalodontologico.service;

import com.portalodontologico.model.Odontologo;
import com.portalodontologico.repository.OdontologoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OdontologoService {

    private final OdontologoRepository repository;

    public OdontologoService(OdontologoRepository repository) {
        this.repository = repository;
    }

    public List<Odontologo> listar() {
        return repository.findAll();
    }

    public Odontologo guardar(Odontologo odontologo) {
        return repository.save(odontologo);
    }

    public Odontologo actualizar(Long id, Odontologo nuevo) {

        Odontologo o = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Odontólogo no encontrado"));

        o.setNombres(nuevo.getNombres());
        o.setApellidos(nuevo.getApellidos());
        o.setEspecialidad(nuevo.getEspecialidad());
        o.setTelefono(nuevo.getTelefono());
        o.setCorreo(nuevo.getCorreo());

        return repository.save(o);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}
