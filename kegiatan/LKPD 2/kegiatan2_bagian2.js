class Rekening {
    #saldo;

    constructor() {
        this.#saldo = 0;
    }

    setor(jumlah) {
        this.#saldo += jumlah;
    }

    tarik(jumlah) {
        if (jumlah <= this.#saldo) {
            this.#saldo -= jumlah;
        } else {
            console.log("Saldo tidak cukup");
        }
    }

    getSaldo() {
        return this.#saldo;
    }
}

// Contoh penggunaan
const rekening = new Rekening();

rekening.setor(100000);
console.log(rekening.getSaldo()); // 100000

rekening.tarik(30000);
console.log(rekening.getSaldo()); // 70000

rekening.tarik(80000); // Saldo tidak cukup
console.log(rekening.getSaldo()); // 70000
 
