import React, { useEffect, useState } from 'react'

const App = () => {

    const [users, setUsers] = useState(null)

    useEffect(() => {
        consultarDatos() // Buscar los datos usando fetch
    }, [])

    const consultarDatos = () => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                console.log(response)

                return response.json()
            })
            .then((data) => {
                console.log(data)
                setUsers(data)
            })
    }

    return (
        <>
            <div>App</div>
            <ul className="list-group">
                {
                    users != null &&
                    users.map((user, index) => {
                        return (
                            <li key={index} className="list-group-item">
                                {user.name}
                            </li>
                        )
                    })
                }
            </ul>
        </>
    )
}

export default App