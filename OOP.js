class Mobil {
  constructor(merk, warna) {
    this.merk = merk;
    this.warna = warna;
  }

  info() {
    return `Mobil ${this.merk} berwarna ${this.warna}`;
  }
}

class MobilSport extends Mobil {
  constructor(merk, warna, kecepatan) {
    super(merk, warna);
    this.kecepatan = kecepatan;
  }

  turbo() {
    return `${this.merk} mengaktifkan turbo dengan kecepatan ${this.kecepatan} km/jam!`;
  }
}

const ferrari = new MobilSport("Ferrari", "Merah", 320);

console.log(ferrari.info());
console.log(ferrari.turbo());
