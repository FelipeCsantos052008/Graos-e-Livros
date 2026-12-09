import fs from "node:fs/promises";
import path from "node:path";

const DEFAULT_VENDEDOR_ID = Number(process.env.SEED_VENDEDOR_ID || 1);
const ASSETS_DIR = path.resolve("../FrontEnd/assets");

const livrosSeed = [
  {
    nome: "O Médico e o Monstro",
    arquivoCapa: "Monstro.jpg",
    sinopse: "A dualidade humana entre o respeitável Dr. Jekyll e seu sombrio alter ego Mr. Hyde.",
    genero: "Clássicos",
    autor: "R. L. Stevenson",
    estado: "usado",
    quantidade: 10,
    precoStr: "29,90",
  },
  {
    nome: "Macbeth",
    arquivoCapa: "Macbeth.jpg",
    sinopse: "A ascensão e queda de um general escocês movido por ambição e profecias.",
    genero: "Clássicos",
    autor: "William Shakespeare",
    estado: "usado",
    quantidade: 10,
    precoStr: "27,50",
  },
  {
    nome: "A Ilha do Dr. Moreau",
    arquivoCapa: "Moreau.jpg",
    sinopse: "Um náufrago descobre experimentos sombrios em uma ilha isolada do Pacífico.",
    genero: "Clássicos",
    autor: "H. G. Wells",
    estado: "usado",
    quantidade: 10,
    precoStr: "34,90",
  },
  {
    nome: "Os Três Mosqueteiros",
    arquivoCapa: "Mosquetes.jpg",
    sinopse: "D'Artagnan junta-se a Athos, Porthos e Aramis em intrigas da França do século XVII.",
    genero: "Aventura",
    autor: "Alexandre Dumas",
    estado: "usado",
    quantidade: 10,
    precoStr: "39,90",
  },
  {
    nome: "O Conde de Monte Cristo",
    arquivoCapa: "Conde.jpg",
    sinopse: "Edmond Dantès elabora uma vingança minuciosa após anos de prisão injusta.",
    genero: "Aventura",
    autor: "Alexandre Dumas",
    estado: "usado",
    quantidade: 10,
    precoStr: "44,90",
  },
  {
    nome: "Um caso em Vermelho",
    arquivoCapa: "Vermelho.jpg",
    sinopse: "Investigação e tensão psicológica em torno de um crime envolto em mistério.",
    genero: "Mistério & drama",
    autor: "Sir Arthur Conan Doyle",
    estado: "usado",
    quantidade: 10,
    precoStr: "25,90",
  },
  {
    nome: "Jurassic Park",
    arquivoCapa: "Jurrasic.jpg",
    sinopse: "Um parque temático com dinossauros clonados sai do controle em uma ilha remota.",
    genero: "Aventura",
    autor: "Michael Crichton",
    estado: "usado",
    quantidade: 10,
    precoStr: "38,90",
  },
  {
    nome: "O Cão dos Baskervilles",
    arquivoCapa: "Baskerville.jpg",
    sinopse: "Sherlock Holmes e Dr. Watson investigam a lenda de um cão espectral nos pântanos.",
    genero: "Mistério & drama",
    autor: "Arthur Conan Doyle",
    estado: "usado",
    quantidade: 10,
    precoStr: "33,90",
  },
  {
    nome: "Memórias Póstumas de Brás Cubas",
    arquivoCapa: "Cubas.jpg",
    sinopse: "Narrado por um defunto-autor, o romance inaugura o realismo na literatura brasileira.",
    genero: "Literatura brasileira",
    autor: "Machado de Assis",
    estado: "usado",
    quantidade: 10,
    precoStr: "29,90",
  },
  {
    nome: "Quincas Borba",
    arquivoCapa: "Quincas.jpg",
    sinopse: "Rubião herda uma fortuna e a filosofia do Humanitismo em uma trajetória de declínio.",
    genero: "Literatura brasileira",
    autor: "Machado de Assis",
    estado: "usado",
    quantidade: 10,
    precoStr: "27,90",
  },
];

function precoParaNumero(precoStr) {
  return Number(String(precoStr).replace(",", "."));
}

async function lerCapaLongtext(nomeArquivo) {
  const caminhoCompleto = path.join(ASSETS_DIR, nomeArquivo);
  const buffer = await fs.readFile(caminhoCompleto);
  const ext = path.extname(nomeArquivo).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";

  // Retorna string Base64 (Data URL) compatível com coluna LONGTEXT e <img src="...">
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

/**
 * Insere os livros iniciais na tabela `livros` (com `capa LONGTEXT`) caso ainda esteja vazia.
 */
export async function seedLivros(db, vendedorId = DEFAULT_VENDEDOR_ID) {
  const [{ total }] = await db.query("SELECT COUNT(*) AS total FROM livros");
  if (total > 0) {
    console.log(`Seed de livros ignorado: já existem ${total} registro(s).`);
    return;
  }

  const sql = `
    INSERT INTO livros (
      nome, capa, sinopse, genero, autor, estado, quantidade, preco, vendedor
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  for (const livro of livrosSeed) {
    const capaLongtext = await lerCapaLongtext(livro.arquivoCapa);
    const preco = precoParaNumero(livro.precoStr);

    await db.execute(sql, [
      livro.nome,
      capaLongtext,
      livro.sinopse,
      livro.genero,
      livro.autor,
      livro.estado,
      livro.quantidade,
      preco,
      vendedorId,
    ]);
  }

  console.log(`Seed concluído: ${livrosSeed.length} livros salvos com capa em LONGTEXT.`);
}