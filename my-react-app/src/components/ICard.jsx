/*import react from'react'
import pic from '../images/photo2.jpg'
function ICard(props)
{
    return(
        <div>
            <h2>College:{props.college}</h2>
            <div>
                <img src={pic} height={200} width={200}></img>
            </div>
            <h2>Roll:{props.roll}</h2>
                <h2>Name:{props.name}</h2>
                <h2>Branch:{props.branch}</h2>0
        </div>
    )
}

export default <ICard></ICard>import react from'react'
import pic from '../images/photo2.jpg'
function ICard(props)
{
    return(
        <div>
            <h2>College:{props.college}</h2>
            <div>
                <img src={pic} height={200} width={200}></img>
            </div>
            <h2>Roll:{props.roll}</h2>
                <h2>Name:{props.name}</h2>
                <h2>Branch:{props.branch}</h2>0
        </div>
    )
}

export default ICard*/

import react from'react'
import pic from '../images/photo2.jpg'
function ICard({data})
{
    return(
        <div>
            <h2>College:{data.college}</h2>
            <div>
                <img src={pic} height={200} width={200}></img>
            </div>
            <h2>Roll:{data.roll}</h2>
                <h2>Name:{data.name}</h2>
                <h2>Branch:{data.branch}</h2>0
        </div>
    )
}

export default ICard