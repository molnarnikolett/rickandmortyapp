import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Pagbutton from "./Pagbutton"

function Table() {
    const [page, setPage] = useState(1)
    const [maxPage, setMaxPage] = useState(0)
    const [data, setData] = useState([])
    const [search, setSearch] = useState("")

    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
            .then(res => res.json())
            .then(result => {
                setData(result.results)
                setMaxPage(result.info.pages)
            })
    }, [page])
    const filtered = data.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <section>
            <input
                type="text"
                placeholder="Search character..."
                onChange={(e) => setSearch(e.target.value)}
            />
            <table border="1">
                <thead>
                    <tr>
                        <th>Avatar</th>
                        <th>Name</th>
                        <th>Species</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {filtered.map(character => (
                        <tr key={character.id}>
                            <td><img src={character.image} alt={character.name} /></td>
                            <td><Link to={`/profile/${character.id}`}>
                                {character.name}
                            </Link></td>
                            <td>{character.species}</td>
                            <td>{character.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table >
            <Pagbutton
                page={page}
                setPage={setPage}
                maxPage={maxPage}
            />
        </section>
    )
}

export default Table