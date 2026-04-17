import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function Character() {
    const { id } = useParams()
    const [character, setCharacter] = useState(null)
    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(data => setCharacter(data))
    }, [id])

    if (!character) {
        return <p>Loading...</p>
    }
    return (
        <table border="1">
            <thead>
                <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Species</th>
                    <th>Status</th>
                    <th>Gender</th>
                    <th>Type</th>
                    <th>Origin</th>
                    <th>Location</th>
                    <th>Episode</th>
                </tr>
            </thead>

            <tbody>
                <tr key={character.id}>
                    <td><img src={character.image} alt={character.name} /></td>
                    <td>{character.name}</td>
                    <td>{character.species}</td>
                    <td>{character.status}</td>
                    <td>{character.gender}</td>
                    <td>{character.type}</td>
                    <td>{character.origin.name}</td>
                    <td>{character.location.name}</td>
                    <td>
                        {character.episode
                            .map(ep => ep.split("/").pop())
                            .join(", ")
                        }
                    </td>
                </tr>
            </tbody>
        </table>
    )
}

export default Character