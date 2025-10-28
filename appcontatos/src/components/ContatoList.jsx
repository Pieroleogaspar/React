import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"

export default function LivroList() {
    // Armazenar a lista de Contatos
    const [contatos, setContatos] = useState([])

    // Será executado quanto a página for carregada 
    useEffect(() => {
        carregarContatos()
    }, [])
    //função para buscar a lista de livros do backend
    const carregarContatos = async () => {
        const resposta = await api.get("/contatos")
        setContatos(resposta.data)
    }
    return (
        <div className="container card p-0 mt-5">
            <div className="card-header text-center">
                <h4>Contatos</h4>
            </div>
            <div className="card-body">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Whatsapp</th>
                            <th>Email</th>
                            </tr>
                    </thead>
                    <tbody>
                        {contatos.map((contato) => (
                            <tr key={contato.id}>
                                <td>{contato.id}</td>
                                <td>{contato.nome}</td>
                                <td>{contato.whatsapp}</td>
                                <td>{contato.email}</td>
                                <td>
                                    <div className= "btn-group">
                                        <Link className="btn btn-sm btn-primary me-2" to={`/editar/${contato.id}`}>
                                        Editar
                                        </Link>
                                        <Link className="btn btn-sm btn-danger">
                                        Excluir
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))} 
                    </tbody>
                </table>
            </div>
        </div>
    )

}