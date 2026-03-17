<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar color="primary">
        <ion-title>Daftar Mahasiswa</ion-title>
      </ion-toolbar>
      <ion-toolbar color="primary">
        <ion-searchbar 
          placeholder="Cari nama mahasiswa..." 
          v-model="searchQuery"
          :debounce="300">
        </ion-searchbar>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-list>
        <ion-item 
          v-for="student in filteredStudents" 
          :key="student.id" 
          :router-link="'/detail/' + student.id"
          button
        >
          <ion-avatar slot="start">
            <img :src="student.photo" />
          </ion-avatar>
          <ion-label>
            <h2>{{ student.name }}</h2>
            <p>ID: {{ student.id }} • Status: {{ 'Aktif' }}</p>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonAvatar, IonLabel, IonSearchbar 
} from '@ionic/vue';
import { ref, computed } from 'vue';
import { students as dummyData } from '@/data/dummy'; // Pastikan path file dummy benar

// 1. Inisialisasi data dummy ke dalam ref
const allStudents = ref(dummyData);
const searchQuery = ref('');

// 2. LOGIC SLICING/FILTERING: 
// Menggunakan Computed agar list ter-update otomatis saat searchQuery berubah
const filteredStudents = computed(() => {
  const query = searchQuery.value.toLowerCase().trim();
  
  if (!query) {
    return allStudents.value; // Jika kosong, tampilkan semua
  }

  return allStudents.value.filter(student => 
    student.name.toLowerCase().includes(query)
  );
});
</script>

<style scoped>
/* Tambahkan styling khusus jika diperlukan */
ion-avatar {
  --border-radius: 8px;
}
</style>