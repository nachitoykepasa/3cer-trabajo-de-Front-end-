import { useState, useEffect } from "react";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";

function App() {
  const [notas, setNota] = useState(() => {
    const guardados = localStorage.getItem("notas")
    return guardados ? JSON.parse(guardados) : []
  })

  //Cada vez que "notas" cambia, se guarda en localStorage
  useEffect(() => {
    localStorage.setItem("notas", JSON.stringify(notas))
  }, [notas])

  function AgregarNota(nuevaNota) {
    setNota([... notas, nuevaNota])
  }

  function eliminarNota(id) {
      setNota(notas.filter((nota) => nota.id !== id))
  }

  return (
    <div>
      <h1>simulacion de Post</h1>
      <NoteForm onAgregar={AgregarNota}></NoteForm>
      <NoteList notas={notas} onEliminar={eliminarNota}></NoteList>
    </div>
  )
}


export default App