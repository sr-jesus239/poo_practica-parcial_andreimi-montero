//1.Objeto literal
const autoPrincipal = {
    marca: "Mazda",
    modelo: "RX-8",
    ruedas: 4,

    arrancar() {
        console.log(`${this.marca}: El auto arrancó`);
    },

    frenar() {
        console.log(`${this.marca}: El auto frenó`);
    }
};

//2.Mostrar antes y después de modificar una propiedad
console.log("Antes de modificar:");
console.log(autoPrincipal);

autoPrincipal.marca = "Subaru";

console.log("Después de modificar:");
console.log(autoPrincipal);

//3.Función constructora
function Auto(a, b, c, d) {
    this.marca = a;
    this.modelo = b;
    this.ruedas = c;
    this.year = d;

    this.arrancar = function () {
        console.log(`${this.marca}: El auto arrancó`);
    };

    this.frenar = function () {
        console.log(`${this.marca}: El auto frenó`);
    };
}

//4.Crear 3 autos diferentes
const auto1 = new Auto("Audi", "A4", 4, 2023);
const auto2 = new Auto("Tesla", "Model 3", 4, 2024);
const auto3 = new Auto("Nissan", "370Z", 4, 2022);

//5.Guardar los autos en un arreglo
const autos = [auto1, auto2, auto3];

//6.Ejecutar métodos en al menos 2 autos
auto1.arrancar();
auto1.frenar();
auto2.arrancar();
auto2.frenar();

// 7. Mostrar el arreglo completo
console.log(autos);