class heroi {
    constructor(nome, idade, tipo ){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;

    }

    atacar(){
        let ataque;
        if(this.tipo === "Mago"){
            ataque = "usou magia";
        }else if(this.tipo === "Guerreiro"){
            ataque = "usou espada";
        }else if(this.tipo === "Monge"){
            ataque = "usou artes marciais";
        }else{
            ataque = "usou shuriken";
        }
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}


// criando herois 
let heroi1 = new heroi("Naruto Uzumaki", 17, "Ninja");
let heroi2 = new heroi("Mago Negro", 34, "Mago ");
let heroi3 = new heroi("Júlio César", 29, "Guerreiro");
let heroi4 = new heroi("Dalai Lama", 45, "Monge");

//atacando com herois 
heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();

