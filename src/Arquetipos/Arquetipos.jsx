import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ARQUETIPOS } from './data';
import './Arquetipos.css';

const Arquetipos = () => {
    const location = useLocation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [touchStartX, setTouchStartX] = useState(0);
    const [bgImage, setBgImage] = useState('');

    // Mostra 5 itens por vez
    const visibleItems = 6;
    const halfVisible = Math.floor(visibleItems / 2);

    // Atualiza a imagem de fundo quando o índice muda
    useEffect(() => {
        setBgImage(ARQUETIPOS[currentIndex].imagemBg);
        
        // Pré-carrega a próxima e anterior imagem
        const nextIndex = (currentIndex + 1) % ARQUETIPOS.length;
        const prevIndex = (currentIndex - 1 + ARQUETIPOS.length) % ARQUETIPOS.length;
        
        const preloadImages = [
            new Image().src = ARQUETIPOS[nextIndex].imagemBg,
            new Image().src = ARQUETIPOS[prevIndex].imagemBg
        ];
    }, [currentIndex]);

    // Cria um array circular para renderização infinita
    const getVisibleArquetipos = () => {
        const result = [];
        for (let i = -halfVisible; i <= halfVisible; i++) {
            const index = (currentIndex + i + ARQUETIPOS.length) % ARQUETIPOS.length;
            result.push({
                ...ARQUETIPOS[index],
                originalIndex: index,
                position: i
            });
        }
        return result;
    };

    const handlePrev = () => {
        setCurrentIndex(prev => (prev === 0 ? ARQUETIPOS.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex(prev => (prev === ARQUETIPOS.length - 1 ? 0 : prev + 1));
    };

    const handleTouchStart = (e) => {
        setTouchStartX(e.touches[0].clientX);
    };

    const handleTouchEnd = (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        if (touchStartX - touchEndX > 50) handleNext();
        if (touchStartX - touchEndX < -50) handlePrev();
    };

    return (
        <div className="arquetipo-outer-container">
            {/* Container do background com imagem dinâmica */}
            <div 
                className="arquetipo-bg-container"
                style={{
                    backgroundImage: `url(${bgImage})`
                }}
            >
                <div className="arquetipo-bg-overlay"></div>
            </div>
            {/* Container do conteúdo */}
            <div 
                className="arquetipo-content-container"
                style={{ '--cor-tema': ARQUETIPOS[currentIndex].corTema }}
            >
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

                <div 
                    className="carrossel-container"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <button className="nav-btn esquerda" onClick={handlePrev}>
                        &lt;
                    </button>

                    <div className="carrossel-track">
                        {getVisibleArquetipos().map((arquetipo) => {
                            const isActive = arquetipo.originalIndex === currentIndex;
                            const distance = Math.abs(arquetipo.position);
                            
                            return (
                                <div
                                    key={`${arquetipo.id}-${arquetipo.originalIndex}`}
                                    className={`arquetipo-item ${isActive ? 'ativo' : ''}`}
                                    style={{
                                        '--distance': distance,
                                        transform: `translateX(calc(${arquetipo.position * 100}% + ${arquetipo.position * 20}px)) 
                                                    scale(${1 - distance * 0.1})`,
                                        opacity: 1 - distance * 0.3,
                                        zIndex: visibleItems - distance
                                    }}
                                    onClick={() => setCurrentIndex(arquetipo.originalIndex)}
                                >
                                    <div className="nome-arquetipo">
                                        {arquetipo.nome.split(' ')[1]}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <button className="nav-btn direita" onClick={handleNext}>
                        &gt;
                    </button>
                </div>

                <div className="info-arquetipo">
                    <h2>{ARQUETIPOS[currentIndex].nome}</h2>
                    <p className="descricao-arquetipo">{ARQUETIPOS[currentIndex].descricao}</p>

                    <div className="detalhes-arquetipo">
                        <div className="vantagens">
                            <h3>VANTAGENS</h3>
                            <ul>
                                {ARQUETIPOS[currentIndex].vantagens.map((vantagem, i) => (
                                    <li key={i}>{vantagem}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="desvantagem">
                            <h3>DESVANTAGEM</h3>
                            <p>{ARQUETIPOS[currentIndex].desvantagem}</p>
                        </div>

                        <div className="habilidade">
                            <h3>HABILIDADE PRINCIPAL</h3>
                            <p>{ARQUETIPOS[currentIndex].habilidade}</p>
                        </div>
                    </div>

                    <button className="btn-selecionar">
                        SELECIONAR ARQUÉTIPO
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Arquetipos;