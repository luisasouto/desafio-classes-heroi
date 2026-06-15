class Heroi {
    constructor(nome, tipo, idade) {
        this.nome = nome;
        this.tipo = tipo;
        this.idade = idade;
    }

    atacar() {
        let ataque;
        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

let heroi1 = new Heroi("harry", "mago", 20);
heroi1.atacar();

