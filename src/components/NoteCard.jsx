function NoteCard({ id, titulo, descripcion, importante, onEliminar }) {
  return (
    <div className={'note-card ${importante ? "importante: "normal'}>
      <button className="btn-eliminar" onClcik={() => onEliminar(id)}>X</button>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </div>
  )
}

export default NoteCard