package com.portalodontologico.controller;

import com.portalodontologico.model.Tratamiento;
import com.portalodontologico.service.TratamientoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tratamientos")
@CrossOrigin(origins = "http://localhost:5173")
public class TratamientoController {

    private final TratamientoService service;

    public TratamientoController(TratamientoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Tratamiento> listar() {
        return service.listar();
    }

    @PostMapping
    public Tratamiento guardar(@RequestBody Tratamiento tratamiento) {
        return service.guardar(tratamiento);
    }

    @PutMapping("/{id}")
    public Tratamiento actualizar(@PathVariable Long id, @RequestBody Tratamiento tratamiento) {
        return service.actualizar(id, tratamiento);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}
