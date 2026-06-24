import NoteCard from "./NoteCard";

function NoteList({ notas, onEliminar }) {
    return (
        <div>
      
      {notas.map((nota) => (
        <NoteCard
          key={nota.id}
          titulo={nota.titulo}
          descripcion={nota.descripcion}
          importante={nota.importante}
          onEliminar={onEliminar}
        /> 
      ))}
    </div>
  )
}

export default NoteList        