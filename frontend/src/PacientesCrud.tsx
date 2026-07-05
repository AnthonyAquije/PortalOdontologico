import { useEffect, useState } from "react";

type Paciente = {
  id?: number;
  nombres: string;
  apellidos: string;
  dni: string;
  telefono: string;
  correo: string;
};

export default function PacientesCrud() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [form, setForm] = useState<Paciente>({
    nombres: "",
    apellidos: "",
    dni: "",
    telefono: "",
    correo: "",
  });

  const cargarPacientes = async () => {
    const res = await fetch("http://localhost:8080/api/pacientes");
    const data = await res.json();
    setPacientes(data);
  };

  const guardarPaciente = async () => {
    await fetch("http://localhost:8080/api/pacientes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      nombres: "",
      apellidos: "",
      dni: "",
      telefono: "",
      correo: "",
    });

    cargarPacientes();
  };

  const eliminarPaciente = async (id?: number) => {
    if (!id) return;

    await fetch(`http://localhost:8080/api/pacientes/${id}`, {
      method: "DELETE",
    });

    cargarPacientes();
  };

  useEffect(() => {
    cargarPacientes();
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Inter, Arial" }}>
      <h2>Gestión de Pacientes</h2>

      <div style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        <input placeholder="Nombres" value={form.nombres} onChange={(e) => setForm({ ...form, nombres: e.target.value })} />
        <input placeholder="Apellidos" value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} />
        <input placeholder="DNI" value={form.dni} onChange={(e) => setForm({ ...form, dni: e.target.value })} />
        <input placeholder="Teléfono" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
        <input placeholder="Correo" value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />

        <button onClick={guardarPaciente}>Guardar Paciente</button>
      </div>

      <h3>Pacientes registrados</h3>

      {pacientes.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "8px" }}>
          <strong>{p.nombres} {p.apellidos}</strong>
          <p>DNI: {p.dni}</p>
          <p>Teléfono: {p.telefono}</p>
          <p>Correo: {p.correo}</p>
          <button onClick={() => eliminarPaciente(p.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}