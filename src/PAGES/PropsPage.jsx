import React from 'react'
import Props from '../COMPONENTS/Props'

function PropsPage() {
  return (
    <div className=' wrapper flex flex-wrap my-10 justify-center gap-4'>
      <Props title="Possum" description="Nocturnal survivor, clever climber." image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-I33BEZ0-GtsCBK-I1KoDzUWBPbZ269ufw0PMzMeEw&s=10"/>
      <Props title="Lion" description="Fearless king of savannah." image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3cxiaID4DZUUkAtD89emejaFupePH6Nr_EtrNarjcQQ&s=10"/>
      <Props title="Elephant" description="Gentle giant, highly intelligent." image="https://upload.wikimedia.org/wikipedia/commons/9/94/178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg"/>
      <Props title="Dolphin" description="Playful swimmer, loves companionship." image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyhkyIbo4Hw8b25qv2hB1X4eemBbJuyhyUjYgKZM2bvw&s=10"/>
      <Props title="Eagle" description="Majestic hunter with precision." image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3NSlexgEDctiFZA2jD6kGGVDMlCGHl8LAKizIL5zEUjIsm5zBxgj2vOCk&s=10"/>
    </div>
  )
}

export default PropsPage
