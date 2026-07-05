package com.portalodontologico.controller;

import com.portalodontologico.repository.PacienteRepository;
import com.portalodontologico.repository.CitaRepository;
import com.portalodontologico.repository.OdontologoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final PacienteRepository pacienteRepository;
    private final CitaRepository citaRepository;
    private final OdontologoRepository odontologoRepository;

    public DashboardController(
            PacienteRepository pacienteRepository,
            CitaRepository citaRepository,
            OdontologoRepository odontologoRepository
    ) {
        this.pacienteRepository = pacienteRepository;
        this.citaRepository = citaRepository;
        this.odontologoRepository = odontologoRepository;
    }

    @GetMapping
    public Map<String, Object> obtenerDashboard() {
        return Map.of(
                "pacientes", pacienteRepository.count(),
                "citas", citaRepository.count(),
                "odontologos", odontologoRepository.count(),
                "mensaje", "Datos reales obtenidos desde PostgreSQL"
        );
    }
}
