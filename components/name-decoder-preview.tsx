"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { NameDecoder, type NameDecoderStyle } from "@/components/name-decoder";

export function NameDecoderPreview() {
  const [durationMs, setDurationMs] = useState(1900);
  const [glitchIntensity, setGlitchIntensity] = useState(0.14);
  const [decodeStyle, setDecodeStyle] = useState<NameDecoderStyle>("cascade");
  const [playCount, setPlayCount] = useState(0);

  return (
    <main className="decoder-preview-page">
      <div className="decoder-preview-wrap">
        <Link className="decoder-preview-back" href="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Voltar ao portfólio
        </Link>

        <header className="decoder-preview-heading">
          <p className="decoder-preview-eyebrow"><span /> LABORATÓRIO DE INTERAÇÃO</p>
          <h1>Prévia do decodificador</h1>
          <p>
            Ajuste o ritmo, a intensidade e a ordem da animação. As alterações aparecem na amostra
            e estes controles existem apenas em desenvolvimento.
          </p>
        </header>

        <section className="decoder-preview-layout" aria-label="Prévia e controles do decodificador">
          <div className="decoder-preview-stage">
            <div className="decoder-preview-stage-meta">
              <span>IDENTITY / 01</span>
              <span>AO VIVO</span>
            </div>
            <h2>
              <NameDecoder
                key={`${playCount}-${durationMs}-${decodeStyle}`}
                text="Deivid Moura"
                durationMs={durationMs}
                glitchIntensity={glitchIntensity}
                decodeStyle={decodeStyle}
              />
            </h2>
            <p className="decoder-preview-stage-note">Uma identidade, caractere por caractere.</p>
            <button
              className="decoder-preview-replay"
              type="button"
              onClick={() => setPlayCount((count) => count + 1)}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reproduzir animação
            </button>
          </div>

          <form className="decoder-preview-controls" onSubmit={(event) => event.preventDefault()}>
            <div className="decoder-preview-controls-heading">
              <div>
                <p>PARÂMETROS</p>
                <h2>Ajuste fino</h2>
              </div>
              <span className="decoder-preview-live-dot" aria-label="Prévia atualizada em tempo real" />
            </div>

            <div className="decoder-preview-control">
              <div className="decoder-preview-control-label">
                <label htmlFor="decoder-duration">Tempo de decodificação</label>
                <output htmlFor="decoder-duration">{(durationMs / 1000).toFixed(1)} s</output>
              </div>
              <input
                id="decoder-duration"
                type="range"
                min="800"
                max="4000"
                step="100"
                value={durationMs}
                onChange={(event) => setDurationMs(Number(event.target.value))}
              />
              <p>Mais tempo cria uma revelação mais lenta e contemplativa.</p>
            </div>

            <div className="decoder-preview-control">
              <div className="decoder-preview-control-label">
                <label htmlFor="decoder-intensity">Intensidade do glitch</label>
                <output htmlFor="decoder-intensity">{Math.round(glitchIntensity * 100)}%</output>
              </div>
              <input
                id="decoder-intensity"
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={glitchIntensity}
                onChange={(event) => setGlitchIntensity(Number(event.target.value))}
              />
              <p>Controla o brilho menta e o deslocamento dos caracteres em transição.</p>
            </div>

            <div className="decoder-preview-control decoder-preview-control-style">
              <label htmlFor="decoder-style">Estilo de revelação</label>
              <select
                id="decoder-style"
                value={decodeStyle}
                onChange={(event) => setDecodeStyle(event.target.value as NameDecoderStyle)}
              >
                <option value="cascade">Cascata · pausa entre palavras</option>
                <option value="flow">Fluxo · ritmo contínuo</option>
              </select>
            </div>
          </form>
        </section>

        <footer className="decoder-preview-footnote">
          <span>DECODIFICADOR REUTILIZÁVEL</span>
          <span>RESPEITA MOVIMENTO REDUZIDO</span>
        </footer>
      </div>
    </main>
  );
}
