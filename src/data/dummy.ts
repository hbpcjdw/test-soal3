export const students = Array.from({ length: 500 }, (_, i) => ({
  id: i,
  name: `Mahasiswa ke-${i}`,
  // Menggunakan source.unsplash.com dengan parameter random agar tidak kena cache
  // W=2000 & H=2000 memastikan gambar berukuran besar (High Res)
  photo: `https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=2000&auto=format&fit=crop&random=${i}` 
}));

console.log(students);