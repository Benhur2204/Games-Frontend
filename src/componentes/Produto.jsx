import { useState, useEffect } from 'react';
import Alerta from './Alerta';

function Produto() {

    const [listaObjetos, setListaObjetos] = useState([]);
    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [editar, setEditar] = useState(false);
    const [objeto, setObjeto] = useState({
        "cadastro": "", "marca": "", "modelo": "",
        "quantidade": "", "valor": "", "data_entrada": ""
    });

    const novoObjeto = () => {
        setEditar(false);
        setAlerta({ status: "", message: "" });
        setObjeto({
            "cadastro": 0,
            "marca": "",
            "modelo": "",
            "quantidade": "",
            "valor": "",
            "data_entrada": new Date().toISOString().slice(0, 10)
        });
    }

    const editarObjeto = async cadastro => {
        setEditar(true);
        setAlerta({ status: "", message: "" });
        await fetch(`http://localhost:3002/video_games/${cadastro}`)
            .then(response => response.json())
            .then(data => setObjeto(data))
            .catch(err => console.log(err));
    }

    const acaoCadastrar = async e => {
        e.preventDefault();
        const metodo = editar ? "PUT" : "POST";
        try {
            await fetch(`http://localhost:3002/video_games`, {
                method: metodo,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(objeto),
            }).then(response => response.json())
                .then(json => {
                    setAlerta({ status: json.status, message: json.message });
                    setObjeto(json.objeto)
                    if (!editar) {
                        setEditar(true);
                    }
                });
        } catch (err) {
            console.error(err.message);
        }
        recuperaProdutos();
    }

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setObjeto({ ...objeto, [name]: value });
    }

    const recuperaProdutos = async () => {
        await fetch(`http://localhost:3002/video_games`)
            .then(response => response.json())
            .then(data => setListaObjetos(data))
            .catch(err => console.log('Erro: ' + err))
    }

    useEffect(() => {
        recuperaProdutos();
    }, []);


    const remover = async objeto => {
        if (window.confirm('Deseja remover este objeto?')) {
            try {
                await fetch(`http://localhost:3002/video_games/${objeto.cadastro}`,
                    { method: "DELETE" })
                    .then(response => response.json())
                    .then(json => setAlerta({ status: json.status, message: json.message }))
                recuperaProdutos();
            } catch (err) {
                console.log('Erro: ' + err)
            }
        }
    }
    return (
        <>
            <div style={{ padding: '20px' }}>
                <h1>Vídeo Games</h1>
                <Alerta alerta={alerta} />
                {listaObjetos.length === 0 && <h1>Nenhum produto</h1>}
                {listaObjetos.length > 0 && (
                    <div className="table-responsive">
                        <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalEdicao"
                            onClick={() => novoObjeto()}>
                            Novo <i className="bi bi-file-earmark-plus"></i>
                        </button>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col"
                                        style={{ textAlign: 'center' }}>Ações</th>
                                    <th scope="col">Cadastro</th>
                                    <th scope="col">Marca</th>
                                    <th scope="col">Modelo</th>
                                    <th scope="col">Quantidade Disponível</th>
                                    <th scope="col">Valor</th>
                                    <th scope="col">Data Entrada</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaObjetos.map(objeto => (
                                    <tr key={objeto.cadastro}>
                                        <td align="center">
                                            <button className="btn btn-info"
                                                data-bs-toggle="modal" data-bs-target="#modalEdicao"
                                                onClick={() => editarObjeto(objeto.cadastro)}>
                                                <i className="bi bi-pencil-square"></i>
                                            </button>
                                            <button className="btn btn-danger" title="Remover" onClick={() => { remover(objeto) }}>
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </td>
                                        <th scope="row">{objeto.cadastro}</th>
                                        <td>{objeto.marca}</td>
                                        <td>{objeto.modelo}</td>
                                        <td>{objeto.quantidade}</td>
                                        <td>{objeto.valor}</td>
                                        <td>{objeto.data_entrada}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="modal fade" id="modalEdicao" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="exampleModalLabel">Consoles</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <form id="formulario" onSubmit={acaoCadastrar}>
                                        <div className="modal-body">
                                            <Alerta alerta={alerta} />
                                            <div className="form-group">
                                                <label htmlFor="txtCadastro" className="form-label">
                                                    Cadastro
                                                </label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control"
                                                    id="txtCadastro"
                                                    name="cadastro"
                                                    value={objeto.cadastro}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtNome" className="form-label">
                                                    Marca
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="txtNome"
                                                    name="marca"
                                                    value={objeto.marca}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtDescricao" className="form-label">
                                                    Modelo
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="txtDescricao"
                                                    name="modelo"
                                                    value={objeto.modelo}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtEstoque" className="form-label">
                                                    Quantidade Disponível
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    id="txtEstoque"
                                                    name="quantidade"
                                                    value={objeto.quantidade}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtValor" className="form-label">
                                                    Valor
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    id="txtValor"
                                                    name="valor"
                                                    value={objeto.valor}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtDataCadastro" className="form-label">
                                                    Data de Entrada
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    id="txtDataCadastro"
                                                    name="data_entrada"
                                                    value={objeto.data_entrada}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="modal-footer">
                                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Fechar</button>
                                            <button type="submit" className="btn btn-success" >
                                                Salvar  <i className="bi bi-save"></i>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Produto;