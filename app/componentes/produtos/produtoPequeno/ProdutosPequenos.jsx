import Image from "next/image";

import camisa1Img from "./imagens/camisa1.jpg";
import camisa2Img from "./imagens/camisa2.jpg";
import camisa3Img from "./imagens/camisa3.jpg";
import paisagem1Img from "./imagens/paisagem1.jpg";
import paisagem2Img from "./imagens/paisagem2.jpg";
import paisagem3Img from "./imagens/paisagem3.jpg";
import sapato1Img from "./imagens/sapato1.jpg";
import sapato2Img from "./imagens/sapato2.jpg";
import sapato3Img from "./imagens/sapato3.jpg";
import sapato4Img from "./imagens/sapato4.jpg";
import sapato5Img from "./imagens/sapato5.jpg";

import "./produtospequenos.css";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

const produtoImagens = {
  camisa1: camisa1Img,
  camisa2: camisa2Img,
  camisa3: camisa3Img,
  paisagem1: paisagem1Img,
  paisagem2: paisagem2Img,
  paisagem3: paisagem3Img,
  sapato1: sapato1Img,
  sapato2: sapato2Img,
  sapato3: sapato3Img,
  sapato4: sapato4Img,
  sapato5: sapato5Img,
};

export default function ProdutosPequenos({ id, name, price }) {
  const imagemProduto = produtoImagens[id];

  return (
    <article className="produto-pequeno" aria-labelledby={`${id}-titulo`}>
      <div className="produto-pequeno__imagem" role="presentation" aria-hidden="true">
        {imagemProduto ? (
          <Image
            src={imagemProduto}
            alt=""
            className="produto-pequeno__imagem-foto"
            sizes="(max-width: 480px) 70vw, (max-width: 768px) 45vw, 180px"
            priority={id === "sapato1"}
          />
        ) : null}
      </div>
      <h3 id={`${id}-titulo`} className="produto-pequeno__nome">
        {name}
      </h3>
      <span className="produto-pequeno__separador" aria-hidden="true" />
      <p className="produto-pequeno__valor">{currencyFormatter.format(price)}</p>
    </article>
  );
}
