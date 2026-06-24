import { useState } from "react";

function NoteForm({ onAgregar }) {
  const [titulo, setTitulo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [importante, setImportante] = useState(false)

  function handleSubmit() {
    if (descripcion.trim() === "") {
      alert("La descripción es obligatoria")
      return
    }

    const nuevaNota = {
      id: Date.now(),
      titulo,
      descripcion,
      importante,
    }

    onAgregar(nuevaNota)

    setTitulo("")
    setDescripcion("")
    setImportante(false)
  }

  return (
    <div className="form-container">
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={importante}
          onChange={(e) => setImportante(e.target.checked)}
        />
        Importante
      </label>
      <button onClick={handleSubmit}>AGREGAR</button>
    </div>
  )
}

export default NoteForm