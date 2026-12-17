import { useEffect, useRef, useState } from 'react';

import {
  FiSearch,
  FiMapPin,
  FiArrowRight,
  FiCloud,
  FiAlertCircle,
} from 'react-icons/fi';

import {
  buscarCidades,
  buscarPrevisao,
} from '../api/api';

import Card from '../Components/Card/Card';

const CIDADES = [
  'Salvador',
  'São Paulo',
  'Rio de Janeiro',
  'Belo Horizonte',
  'Curitiba',
];

export default function Home() {
  const [input, setInput] = useState('');
  const [cidades, setCidades] = useState([]);
  const [previsao, setPrevisao] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const requestRef = useRef(null);

  useEffect(() => {
    return () => requestRef.current?.abort();
  }, []);

  async function executarRequest(callback) {
    requestRef.current?.abort();

    const controller = new AbortController();

    requestRef.current = controller;

    setLoading(true);
    setErro('');

    try {
      await callback(controller.signal);
    } catch (error) {
      if (
        error.name !== 'AbortError' &&
        !controller.signal.aborted
      ) {
        setErro(
          error.message || 'Erro ao consultar a previsão.'
        );
      }
    } finally {
      if (requestRef.current === controller) {
        setLoading(false);
      }
    }
  }

  async function pesquisar(nome) {
    const termo = nome.trim();

    if (termo.length < 2) {
      setErro('Digite pelo menos duas letras.');
      return;
    }

    setInput(termo);
    setCidades([]);
    setPrevisao(null);

    await executarRequest(async signal => {
      const resultados = await buscarCidades(
        termo,
        signal
      );

      if (signal.aborted) return;

      if (!resultados.length) {
        throw new Error(
          'Nenhuma cidade encontrada. Confira o nome informado.'
        );
      }

      if (resultados.length === 1) {
        const dados = await buscarPrevisao(
          resultados[0],
          signal
        );

        if (!signal.aborted) {
          setPrevisao(dados);
        }

        return;
      }

      setCidades(resultados);
    });
  }

  async function selecionarCidade(cidade) {
    setCidades([]);
    setPrevisao(null);
    setInput(cidade.name);

    await executarRequest(async signal => {
      const dados = await buscarPrevisao(
        cidade,
        signal
      );

      if (!signal.aborted) {
        setPrevisao(dados);
      }
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    pesquisar(input);
  }

  return (
    <main className="weather-page">

      <section className="search-section">

        <div className="search-heading">

          <h1>
            E aí, vai chuvê<span>?</span>
          </h1>

          <p>
            O tempo muda. Seus planos não precisam.
          </p>

        </div>

        <form
          className="search-form"
          onSubmit={handleSubmit}
        >

          <FiSearch aria-hidden="true" />

          <input
            type="search"
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder="Digite uma cidade"
            aria-label="Pesquisar cidade"
            autoComplete="off"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Consultando...' : 'Pesquisar'}
            {!loading && <FiArrowRight />}
          </button>

        </form>

        <div className="quick-cities">

          {CIDADES.map(cidade => (
            <button
              key={cidade}
              type="button"
              disabled={loading}
              onClick={() => pesquisar(cidade)}
            >
              <FiMapPin />
              {cidade}
            </button>
          ))}

        </div>

        {cidades.length > 0 && (

          <div className="city-results">

            <p>Selecione sua cidade</p>

            {cidades.map(cidade => (

              <button
                key={cidade.id}
                type="button"
                onClick={() => selecionarCidade(cidade)}
              >

                <FiMapPin />

                <div>
                  <strong>{cidade.name}</strong>

                  <small>
                    {[
                      cidade.admin2,
                      cidade.admin1,
                      'Brasil',
                    ].filter(Boolean).join(' · ')}
                  </small>
                </div>

                <FiArrowRight />

              </button>

            ))}

          </div>

        )}

      </section>

      {erro && (

        <div className="error-message" role="alert">
          <FiAlertCircle />
          {erro}
        </div>

      )}

      {loading && (

        <div className="loading-state" role="status">

          <div className="loader" />

          <p>Consultando dados meteorológicos...</p>

        </div>

      )}

      {!loading && previsao && (
        <Card previsao={previsao} />
      )}

      {!loading &&
        !previsao &&
        !erro &&
        !cidades.length && (

          <section className="empty-state">

            <div className="empty-illustration">
              <FiCloud />
            </div>

            <h2>Qual é o seu próximo destino?</h2>

            <p>
              Pesquise uma cidade para acompanhar a temperatura,
              a possibilidade de chuva e as condições do tempo.
            </p>

          </section>

        )}

    </main>
  );
}
