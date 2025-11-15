<template>
  <ion-page>
    <ion-header>
      <ion-toolbar><ion-title>Daftar Data</ion-title></ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-button color="success" @click="router.push('/tabs/create')">
        Tambah Data
      </ion-button>
      <main>
        <CardComponent
        v-for="item in dataList"
        :key="item.id"
        :id="item.id"
        :postsid="item.user_id"
        :title="item.judul"
        :subtitle="item.deskripsi"
        > 
        <slot>
        <ion-button size="small" color="primary" @click="edit(item)">Edit</ion-button>
        <ion-button size="small" color="danger" @click="hapus(item)">Hapus</ion-button>
        </slot>
        </CardComponent>
      </main>
    </ion-content>
  </ion-page>
</template>

<style>
@media (min-width:750px) {
  main {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width:950px) {
  main {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from "@ionic/vue";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import CardComponent from "@/components/CardComponent.vue";

const router = useRouter();
const dataList = ref([]);

const loadData = async () => {
  try {
    const response = await axios.get("http://localhost:8000/posts");
    console.log("Posts response:", response.data);
    if (response.data.success) {
      dataList.value = response.data.data;
    }
  } catch (error) {
    console.error("Error loading posts:", error);
  }
};

const hapus = async (item) => {
  const id = item.id;
  if (!id) return alert("ID tidak ditemukan!");

  if (!confirm("Hapus data ini?")) return;

  await axios.delete(`http://localhost:8000/posts/${id}`);
  loadData();
};


const edit = (item) => {
  const id = item.id;
  if (!id) return alert("ID tidak ditemukan!");
  router.push(`/tabs/edit/${id}`);
};

onMounted(loadData);
</script>
