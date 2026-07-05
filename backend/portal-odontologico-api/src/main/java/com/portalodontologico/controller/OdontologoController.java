package com.portalodontologico.controller;

import com.portalodontologico.model.Odontologo;
import com.portalodontologico.service.OdontologoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/odontologos")
@CrossOrigin(origins = "http://localhost:5173")
public class OdontologoController {

    private final OdontologoService service;

    public OdontologoController(OdontologoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Odontologo> listar() {
        return service.listar();
    }

    @PostMapping
    public Odontologo guardar(@RequestBody Odontologo odontologo) {
        return service.guardar(odontologo);
    }

    @PutMapping("/{id}")
    public Odontologo actualizar(@PathVariable Long id,
                                 @RequestBody Odontologo odontologo) {
        return service.actualizar(id, odontologo);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}
