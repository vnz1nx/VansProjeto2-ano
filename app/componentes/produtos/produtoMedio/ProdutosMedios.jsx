import Image from "next/image";

import sapatoImg from "./imagens/sapato.jpg";
import skatistaImg from "./imagens/skatista.jpg";

import "./produtosmedios.css";

const imagensMedias = {
  sapato: sapatoImg,
  skatista: skatistaImg,
};

export default function ProdutosMedios({ highlights, id }) {
  const imagem = imagensMedias[id];

  return (
    <article className="produto-medio" aria-labelledby={`${id}-destaque`}>
      <div className="produto-medio__conteudo">
        <h3 id={`${id}-destaque`} className="produto-medio__titulo">
          {highlights.map((texto) => (
            <span key={texto}>{texto}</span>
          ))}
        </h3>
        <span className="produto-medio__linha" aria-hidden="true" />
        <button type="button" className="produto-medio__cta">
          Comprar
        </button>
      </div>
      <div className="produto-medio__imagem" role="presentation" aria-hidden="true">
        {imagem ? (
          <Image
            src={imagem}
            alt=""
            className="produto-medio__imagem-foto"
            sizes="(max-width: 768px) 70vw, (max-width: 1024px) 45vw, 320px"
            priority={id === "skatista"}
          />
        ) : null}
      </div>
    </article>
  );
}
