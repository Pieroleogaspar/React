import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";
import { MaskedInput } from "react-maskara"

export default function ContatoForm() {
    const [nome, setNome] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [email, setEmail] = useState("");

    // Recupera o id da URL
    const { id } = useParams();
    // Hook para navegação programática
    const navigate = useNavigate();

    // Leitura dos dados para edição
    useEffect(() => {
        if (id) {
            api.get(`/contatos/${id}`)
                .then((resposta) => {
                    setNome(resposta.data.nome)
                    setWhatsapp(resposta.data.whatsapp)
                    setEmail(resposta.data.email)
                })
        }
    }, [id])

    // Salvar os dados
    const salvar = async (e) => {
        // Desativa o comportamento padrão do navegador (atualizar a pagina)
        e.preventDefault()

        // Cria o objeto com os dados do formulario
        const dados = { nome, whatsapp, email }

        // Envia o objeto para o backend pelo metodo Post (criar)
        if (id) {
            await api.put(`/contato/${id}`, dados); // Editar
        } else {
            await api.post("/contatos", dados); // criar novo 
        }

        // Redireciona o usuario para a rota principal (listagem de livros)
        navigate("/")
    }


    return (
        <div className="container card p-0 mt-5" style={{ maxWidth: "500px" }}>
            <div className="card-header">
                <h5>{id ? "Editar Contato" : "Novo Contato"}</h5>
            </div>
            <div className="card-body">

                <form>
                    <div className="mb-3">
                        <label className="form-label">Nome</label>
                        <input
                            type="text"
                            className="form-control"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>

                    {/* Preço e Categoria lado a lado */}
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label className="form-label">Whatsapp</label>
                            <MaskedInput
                                mask="(99) 99999-9999"
                                id="Whatsapp"
                                name="whatsapp"
                                className="form-control"
                                type="tel"
                                placeholder="(xx) xxxxx-xxxx"
                                value={whatsapp}
                                onChange={(e) => setWhatsapp(e.target.value)}
                            />

                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Email</label>
                            <input
                                type="text"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                    </div>


                    <button type="submit" onClick={salvar} className="btn btn-success">Salvar</button>
                    <Link className="btn btn-warning ms-2" to={`/`}>
                        Voltar
                    </Link>
                </form>
            </div>
        </div>
    );
}
