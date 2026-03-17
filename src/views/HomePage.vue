<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Blank</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Blank</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-header><ion-toolbar><ion-title>Detail Mahasiswa</ion-title></ion-toolbar></ion-header>
      <ion-content>
        <div v-if="student">
          <div v-for="student in students" :key="student.id" style="margin-bottom: 20px; border-bottom: 1px solid #ccc;">
            <img :src="student.photo" style="width: 100%; height: auto; min-height: 200px; background: #eee;" />
            <h1>{{ student.name }}</h1>
            <p>ID Mahasiswa: {{ student.id }}</p>
          </div>
        </div>
      </ion-content>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
// import { useRoute } from 'vue-router';
import { students } from '../data/dummy';
import { onMounted } from 'vue';


// const route = useRoute();
const student = students;

onMounted(() => {
  // REPRODUCE LEAK: Menambahkan listener global tanpa remove
  console.log('asdasdas', student);
  // window.addEventListener('resize', () => {
  //   console.log('Window resized for student:', student?.name);
  // });
});
</script>

<style scoped>
#container {
  text-align: center;
  
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  
  color: #8c8c8c;
  
  margin: 0;
}

#container a {
  text-decoration: none;
}
</style>
