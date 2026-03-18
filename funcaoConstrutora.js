function Livro(titulo, autor){
    this.titulo = titulo
    this.autor = autor
    this.descrever = function(){
        return `O livro ${this.titulo} foi escrito por ${this.autor}`
    }
}

const livro1 = new Livro ('Agradeça e seja feliz', 'Robert A. Emmons');
const livro2 = new Livro ('Nunca desista dos seus Sonhos', 'Augusto Cury');

console.log(livro1);
console.log(livro2);
console.log(livro1.descrever());
console.log(livro2.descrever());