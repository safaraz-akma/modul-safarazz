<script setup>
import ProductList from "../components/ProductCard.vue";
const DaftarProduk = [
  {
    id: 1,
    nama: "Seragam Sekolah",
    harga: 150000,
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVM5-ENpYBGBgKGfWt-Oz498G9US6dx8JDIwowZISnoc0Jm9yZCjtBw9s&s=10",
  },
  {
    id: 2,
    nama: "topi sekolah",
    harga: 80000,
    gambar: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQveohW5cda3M7SOpIzDsTnfkdXo8SiKCFSYoMDNm4q5eGYNa_q15KlnVYnZgbk-hUY7hBrscUKh19fnTSlDa3mkwDAO47sR4pd2bvSo95eDADBrp9PIx2Sx-3Bg3kdlIOLLJiMe-0&usqp=CAc",
  },
  {
    id: 3,
    nama: "Sepatu Sekolah",
    harga: 200000,
    gambar: "https://www.happystore.id/_next/image?url=https%3A%2F%2Fcf.shopee.co.id%2Ffile%2Fid-11134207-7rasb-m13kkvtth7vs38&w=1200&q=75",
  },
  {
    id: 4,
    nama: "Buku Pelajaran",
    harga: 50000,
    gambar: "https://bangkitperkasa.com/storage/2023/12/Buku-Tulis-Campuss-50-Lembar.jpeg",
  },
  {
    id: 5,
    nama: "Pensil",
    harga: 5000,
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv39l_6u04qZcxyTpneenxkOeztUraqRPUwJgM7-KTww&s=10",
  },
  {
    id: 6,
    nama: "kaos kaki",
    harga: 25.000,
    gambar: "https://contents.mediadecathlon.com/p2579418/k$82d5c5b00e127c0c8e9560bcd288481d/kaos-kaki-mendaki-hike-900-panjang-isi-2-pasang-hitam-quechua-8647192.jpg?f=1920x0&format=auto",
  },
];
</script>
<template>
  <main>
    <h1>Product Page</h1>
    <div class="grid">
      <ProductList
        v-for="produk in DaftarProduk"
        :key="produk.id"
        :nama="produk.nama"
        :harga ="produk.harga"
        :gambar="produk.gambar"
      />
    </div>
  </main>
</template>
<style scoped>
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
h1{
  text-align:center;
  background: linear-gradient(to right,red, orange);
  color: white;
  padding: 30px;
}
</style>