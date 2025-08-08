import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'

import './Atributos.css';

const atributosIniciais = [
  {
    nome: 'FORÇA',
    sigla: 'FOR',
    valor: 1,
    descricao: 'Determina sua potência muscular e habilidade atlética. Importante para combates físicos, força bruta e ações físicas intensas.',
  },
  {
    nome: 'AGILIDADE',
    sigla: 'AGI',
    valor: 1,
    descricao: 'Define sua coordenação motora e velocidade. Essencial para esquiva, reflexos e manobras rápidas.',
  },
  {
    nome: 'INTELECTO',
    sigla: 'INT',
    valor: 1,
    descricao: 'Reflete sua capacidade de raciocínio, lógica e conhecimento. Importante para perícias mentais.',
  },
  {
    nome: 'PRESENÇA',
    sigla: 'PRE',
    valor: 1,
    descricao: 'Sua força de personalidade e carisma. Influencia interações sociais, persuasão e liderança.',
  },
  {
    nome: 'VIGOR',
    sigla: 'VIG',
    valor: 1,
    descricao: 'Determina sua resistência física e capacidade de suportar dano. Essencial para sobrevivência.',
  },
  {
    nome: 'CARISMA',
    sigla: 'CAR',
    valor: 1,
    descricao: 'O carisma das pessoas, convencer, seduzir, etc. CAR é usado em testes que envolvem interação social, disputas de discursos, demonstrações artísticas, etc',
  },
];

function Atributos() {
  const location = useLocation();
  const [atributos, setAtributos] = useState(atributosIniciais);
  const [selecionado, setSelecionado] = useState(null);

  // Pontos iniciais (1 em cada atributo) + pontos adicionais + pontos de atributos zerados
  const pontosIniciais = 6;
  const pontosAdicionais = 10;
  const pontosZerados = atributos.filter(a => a.valor === 0).length;
  const pontosTotaisDisponiveis = pontosIniciais + pontosAdicionais + pontosZerados;

  const pontosDistribuidos = atributos.reduce((acc, a) => acc + a.valor, 0); // Corrigido a.valor
  const pontosRestantes = pontosTotaisDisponiveis - pontosDistribuidos;

  const alterarValor = (index, novoValor) => {
    novoValor = Math.min(5, Math.max(0, Number(novoValor)));

    setAtributos(prev => {
      const valorAtual = prev[index].valor;
      const diferenca = novoValor - valorAtual;

      if (diferenca > 0 && diferenca > pontosRestantes) return prev;

      const atualizados = [...prev];
      atualizados[index] = { ...atualizados[index], valor: novoValor };
      return atualizados;
    });
  };

  const totalAtributos = atributos.length;
  const angulo = 360 / totalAtributos;

  return (
    <div className="atributos-container">
      <div className="titulo-nav">
        <Link to="/atributos" className={location.pathname === '/atributos' ? 'ativo' : ''}>
          Atributos
        </Link>
        <Link to="/arquetipos" className={location.pathname === '/arquetipos' ? 'ativo' : ''}>
          Arquétipo
        </Link>
        <Link to="/classe" className={location.pathname === '/classe' ? 'ativo' : ''}>
          Classe
        </Link>
        <Link to="/toques-finais" className={location.pathname === '/toques-finais' ? 'ativo' : ''}>
          Toques Finais
        </Link>
      </div>

      <div className="conteudo">
        <div className="descricao">
          <p>
            Todos os atributos começam com 1. Você tem 10 pontos para distribuir.
            Reduzir um atributo para 0 te dá +1 ponto adicional.
            O valor máximo por atributo é 5.
          </p>
          <p><strong>Pontos restantes:</strong> {pontosRestantes}</p>
          {pontosRestantes < 0 && <p className="erro">Você está usando mais pontos do que disponível!</p>}

          {selecionado !== null && (
            <div className="detalhe">
              <h3>{atributos[selecionado].nome} ({atributos[selecionado].sigla})</h3>
              <p>{atributos[selecionado].descricao}</p>
            </div>
          )}
        </div>

        <div className="circulo">
          {atributos.map((atributo, index) => (
            <div
              key={index}
              className={`atributo-bolha ${selecionado === index ? 'ativo' : ''} ${atributo.valor === 0 ? 'zerado' : ''}`}
              onClick={() => setSelecionado(index)}
              style={{ transform: `rotate(${index * angulo}deg) translate(0, -150px) rotate(-${index * angulo}deg)` }}
            >
              <input
                type="number"
                className="valor-input"
                value={atributo.valor}
                min="0"
                max="5"
                onChange={(e) => alterarValor(index, e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
              <div className="sigla">{atributo.sigla}</div>
            </div>
          ))}
          <div className="centro">ATRIBUTOS</div>
        </div>
      </div>
    </div>
  );
}

export default Atributos;