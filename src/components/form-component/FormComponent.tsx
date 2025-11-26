import { useState } from "react"
import type { FormProps } from "../../interfaces/item.interface"


const FormComponent = ({onAddItem}: FormProps) => {

  const [text,setText] = useState<string>('')
  const addItem = (evt: React.FormEvent) => {
    evt.preventDefault()
   //console.log(4545649876512)
   if(text.trim()){
    onAddItem({
      text:text.trim(), //text: text,
      createdAt: new Date()
    })
    setText('')
   }

  }

  return (
    <form onSubmit={addItem}>
      <input
        type="text"
        placeholder="Agregar..."
        value={text}
      />
      <button type="submit">Agregar</button>
    </form>
  )
}

export default FormComponent