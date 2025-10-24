'use client'
import React from 'react'
import Card from './Card'

const cardContent = [
  { img:'/fratii.jpg', title:'Eu tu si Kitty', text:'Reuniunea fratiilor', rotation:0 },
  { img:'/mihaiKittyVechi.jpg', title:'Tu si kitty', text:'cand era kitty si aveai bluza pe care acum am purtat o eu,si acum o poarta ea', rotation:15 },
  { img:'/mihaiMC.jpg', title:'Tu la McDonalds', text:'Pe vremea cand inca erai in germanica', rotation:-15 },
  { img:'/mihaiGermania.jpg', title:'Tot mihaita in Germania', text:'Cand erai mai tinerel si erai la costum,inca mai vorbeai cu mama', rotation:15 },
    { img:'/mihaiFotbal.jpg', title:'Mihaita jucand Fotbal', text:'Faceai duble de mic,talentu inca era acolo', rotation:-15 },

  { img:'/familie.jpg', title:'O poza veche', text:'Poza asta n are cuvinte de exprimat', rotation:15 },
  { img:'/mihaiVechi.jpg', title:'Pe vremea cand erai mai micut', text:'Imbracat la camasa frumos,nu mai tin minte unde erai aici', rotation:-15 },

    { img:'/mihaiCata.jpg', title:'O poza cu mine si cu tine', text:'Asta e mai recenta,cand ai venit dupa o gramada de timp la noi,acum camasa ta imi apartine', rotation:15 },
    
    { img:'/mihaiKittyNou.jpg', title:'Kitty si Mihai', text:'Recenta si asta,tu si cu kittuta ce frumos stateati', rotation:-15 },


  { img:'/mihaiEuUrs.jpg', title:'Iar in ultimul rand', text:'Poza asta cu mine si cu tine frate si cu ursu,cand ma uit la poza asta simt mereu ceva care ma topeste si parca ma transpune in acel moment', rotation:15 },
]

function CardSection() {
  return (
    <div className="relative">
      {/* background blur overlay */}
      <div className="absolute inset-0 backdrop-blur bg-black/70"></div>

      <div className="relative z-10">
        {cardContent.map((card, index) => (
          <Card
            key={index}
            img={card.img}
            title={card.title}
            text={card.text}
            rotation={card.rotation}
          />
        ))}
      </div>
    </div>
  )
}

export default CardSection
