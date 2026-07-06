package com.portalodontologico.controller;

import com.portalodontologico.model.HistorialClinico;
import com.portalodontologico.service.HistorialClinicoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/historial")
@CrossOrigin(origins = "http://localhost:5173")
public class HistorialClinicoController {

    private final HistorialClinicoService service;

    public HistorialClinicoController(HistorialClinicoService service) {
        this.service = service;
    }

    @GetMapping
    public List<HistorialClinico> listar() {
        return service.listar();
    }

    @PostMapping
    public HistorialClinico guardar(@RequestBody HistorialClinico historial) {
        return service.guardar(historial);
    }

    @PutMapping("/{id}")
    public HistorialClinico actualizar(@PathVariable Long id, @RequestBody HistorialClinico historial) {
        return service.actualizar(id, historial);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}
