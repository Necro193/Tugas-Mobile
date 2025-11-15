<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Edit Postingan</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent class="ion-padding">
      <IonList>

        <IonItem>
          <IonInput v-model="judul" placeholder="Judul"></IonInput>
        </IonItem>

        <IonItem>
          <IonInput v-model="deskripsi" placeholder="Deskripsi"></IonInput>
        </IonItem>

      </IonList>

      <IonButton expand="block" class="ion-margin-top" @click="submitForm">
        Simpan Perubahan
      </IonButton>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonInput, IonButton } from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from '@/utils/axios';

const router = useRouter();
const route = useRoute();

const judul = ref('');
const deskripsi = ref('');

const id = route.params.id;

// ✔ Load data benar
onMounted(async () => {
  try {
    const res = await api.get(`/posts/${id}`);

    // FIX ❗ Ambil langsung object, bukan array
    const data = res.data.data;

    judul.value = data.judul;
    deskripsi.value = data.deskripsi;

  } catch (err) {
    console.error("❌ Error load data:", err);
    alert("Gagal memuat data");
  }
});

// ✔ Update
const submitForm = async () => {
  try {
    const res = await api.put(`/posts/${id}`, {
      judul: judul.value,
      deskripsi: deskripsi.value
    });

    if (res.data.success) {
      alert("✅ Data berhasil diperbarui!");
      
      // FIX ❗ kembali ke list
      router.push('/tabs/tab1');
    }

  } catch (err) {
    console.error("❌ Error update:", err);
    alert("Terjadi kesalahan saat update.");
  }
};
</script>
