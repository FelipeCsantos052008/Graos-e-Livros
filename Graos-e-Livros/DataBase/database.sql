
CREATE DATABASE IF NOT EXISTS grainsandpages;

USE grainsandpages;

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100),
    email VARCHAR(256) UNIQUE,
    senha VARCHAR(256),
    idade INT
);

CREATE TABLE IF NOT EXISTS livros (
    id_livro INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(255),
    capa LONGTEXT DEFAULT NULL,
    sinopse LONGTEXT,
    genero VARCHAR(100),
    autor VARCHAR(100),
    estado ENUM('novo', 'usado') NOT NULL DEFAULT 'usado',
    quantidade INT,
    preco DECIMAL(6,2),
    vendedor INT NOT NULL,
    data_venda TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT vendedor_livro_fk FOREIGN KEY(vendedor) REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS pedidos (
    id_pedido INT PRIMARY KEY AUTO_INCREMENT,
    id_livro INT NOT NULL,
    id_usuario INT,
    quantidade INT,
    preco INT,
    data_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_entrega TIMESTAMP,
    CONSTRAINT pedidos_usr_fk FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    CONSTRAINT pedidos_livros FOREIGN KEY (id_livro) REFERENCES livros(id_livro)
);

INSERT INTO usuarios(id_usuario,nome,email,senha) VALUES(1,"grains","email@grainsAndPages.com","pages")