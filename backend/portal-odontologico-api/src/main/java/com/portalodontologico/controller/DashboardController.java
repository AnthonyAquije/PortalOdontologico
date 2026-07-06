package com.portalodontologico.controller;

import com.portalodontologico.repository.PacienteRepository;
import com.portalodontologico.repository.CitaRepository;
import com.portalodontologico.repository.OdontologoRepository;
import com.portalodontologico.repository.TratamientoRepository;
import com.portalodontologico.repository.HistorialClinicoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final PacienteRepository pacienteRepository;
    private final CitaRepository citaRepository;
    private final OdontologoRepository odontologoRepository;
    private final TratamientoRepository tratamientoRepository;
    private final HistorialClinicoRepository historialRepository;

    public DashboardController(
            PacienteRepository pacienteRepository,
            CitaRepository citaRepository,
            OdontologoRepository odontologoRepository,
            TratamientoRepository tratamientoRepository,
            HistorialClinicoRepository historialRepository
    ) {
        this.pacienteRepository = pacienteRepository;
        this.citaRepository = citaRepository;
        this.odontologoRepository = odontologoRepository;
        this.tratamientoRepository = tratamientoRepository;
        this.historialRepository = historialRepository;
    }

    @GetMapping
    public Map<String, Object> obtenerDashboard() {
        return Map.of(
                "pacientes", pacienteRepository.count(),
                "citas", citaRepository.count(),
                "odontologos", odontologoRepository.count(),
                "tratamientos", tratamientoRepository.count(),
                "historiales", historialRepository.count(),
                "mensaje", "Datos reales obtenidos desde PostgreSQL"
        );
    }
}
