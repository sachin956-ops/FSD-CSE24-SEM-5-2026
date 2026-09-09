import react from 'react'
import ICard from './ICard'

function ICardGallery()
{
    const student=[{
        college:'ABES ENGINEERING COLLEGE',
         roll:"2400320100943",
         name:"Sachin", branch:"CSE"
    },
{college:'ABES ENGINEERING COLLEGE',
         roll:"2400320100941",
         name:"Sachin gupta", branch:"CSE"}
]
    return (
        <div>
          {
          student.map((ele)=>
          (
            <ICard data={ele} />
          ))
        }

        </div>
    )
}

export default ICardGallery