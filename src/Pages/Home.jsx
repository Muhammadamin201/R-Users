import Rasm from '../assets/people.jpg'
import React from 'react'

export default function Home() {
    let user = [
            {
                id:1,
                img:Rasm,
                name:'Rasulbek',
                age:23,
                info:'A1',
                price:5000
            },
            {
                id:2,
                img:Rasm,
                name:'Ruslon',
                age:25,
                info:'B2',
                price:400
            },
            {
                id:3,
                img:Rasm,
                name:'Anvara',
                age:21,
                info:'B2',
                price:7000
            },
            {
                id:4,
                img:Rasm,
                name:'Umida',
                age:30,
                info:'C2',
                price:50000
            }
        ]
        return(
            <div>
                {user.map(users => (
                    <div key={users.id} className="warp">
                        <img src={users.img} alt="" />
                        <h2>{users.name}</h2>
                        <p>{users.age}</p>
                        <p>{users.info}</p>
                        <mark>{users.price}</mark>
                    </div>
                ))}
            </div>
        )
}
