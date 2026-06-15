import { useState, useEffect } from 'react';
import Alerta from './Alerta';

function Produto() {

    const [listaObjetos, setListaObjetos] = useState([]);
    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [editar, setEditar] = useState(false);
    const [objeto, setObjeto] = useState({
        "codigo": "", "nome": "", "descricao": "",
        "quantidade_estoque": "", "valor": "", "data_cadastro": ""
    });

    const novoObjeto = () => {
        setEditar(false);
        setAlerta({ status: "", message: "" });
        setObjeto({
            "codigo": 0,
            "nome": "",
            "descricao": "",
            "quantidade_estoque": "",
            "valor": "",
            "data_cadastro": new Date().toISOString().slice(0, 10)
        });
    }

    const editarObjeto = async codigo => {
        setEditar(true);
        setAlerta({ status: "", message: "" });
        await fetch(`http://localhost:3002/produtos/${codigo}`)
            .then(response => response.json())
            .then(data => setObjeto(data))
            .catch(err => console.log(err));
    }

    const acaoCadastrar = async e => {
        e.preventDefault();
        const metodo = editar ? "PUT" : "POST";
        try {
            await fetch(`http://localhost:3002/produtos`, {
                method: metodo,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(objeto),
            }).then(response => response.json())
                .then(json => {
                    setAlerta({ status: json.status, message: json.message });
                    setObjeto(json.objeto);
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
        await fetch(`http://localhost:3002/produtos`)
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
                await fetch(`http://localhost:3002/produtos/${objeto.codigo}`,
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
                <h1>Produtos</h1>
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
                                    <th scope="col">Código</th>
                                    <th scope="col">Nome</th>
                                    <th scope="col">Descrição</th>
                                    <th scope="col">Estoque</th>
                                    <th scope="col">Valor</th>
                                    <th scope="col">Data Cadastro</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaObjetos.map(objeto => (
                                    <tr key={objeto.codigo}>
                                        <td align="center">
                                            <button className="btn btn-info"
                                                data-bs-toggle="modal" data-bs-target="#modalEdicao"
                                                onClick={() => editarObjeto(objeto.codigo)}>
                                                <i className="bi bi-pencil-square"></i>
                                            </button>
                                            <button className="btn btn-danger" title="Remover" onClick={() => { remover(objeto) }}>
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </td>
                                        <th scope="row">{objeto.codigo}</th>
                                        <td>{objeto.nome}</td>
                                        <td>{objeto.descricao}</td>
                                        <td>{objeto.quantidade_estoque}</td>
                                        <td>{objeto.valor}</td>
                                        <td>{objeto.data_cadastro}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="modal fade" id="modalEdicao" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="exampleModalLabel">Produto</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <form id="formulario" onSubmit={acaoCadastrar}>
                                        <div className="modal-body">
                                            <Alerta alerta={alerta} />
                                            <div className="form-group">
                                                <label htmlFor="txtCodido" className="form-label">
                                                    Código
                                                </label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control"
                                                    id="txtCodido"
                                                    name="codigo"
                                                    value={objeto.codigo}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtNome" className="form-label">
                                                    Nome
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="txtNome"
                                                    name="nome"
                                                    value={objeto.nome}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtDescricao" className="form-label">
                                                    Descrição
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="txtDescricao"
                                                    name="descricao"
                                                    value={objeto.descricao}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="txtEstoque" className="form-label">
                                                    Estoque
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    id="txtEstoque"
                                                    name="quantidade_estoque"
                                                    value={objeto.quantidade_estoque}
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
                                                    Data de cadastro
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    id="txtDataCadastro"
                                                    name="data_cadastro"
                                                    value={objeto.data_cadastro}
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