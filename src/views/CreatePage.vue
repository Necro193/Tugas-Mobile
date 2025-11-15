<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Tambah Data</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-list>
        <ion-item>
          <ion-input
            v-model="user_id"
            label="User Id"
            label-placement="floating"
            type="text"
          ></ion-input>
        </ion-item>

        <ion-item>
          <ion-input
            v-model="judul"
            label="Judul"
            label-placement="floating"
            type="text"
          ></ion-input>
        </ion-item>

        <ion-item>
          <ion-input
            v-model="deskripsi"
            label="Deskripsi"
            label-placement="floating"
            type="text"
          ></ion-input>
        </ion-item>

        <ion-button 
          expand="block" 
          color="success" 
          @click="submitForm" 
          :disabled="loading"
        >
          {{ loading ? 'Menyimpan...' : 'Simpan Data' }}
        </ion-button>
      </ion-list>
    </ion-content>
  </ion-page>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonInput, IonButton } from '@ionic/vue'

const router = useRouter()

const user_id = ref('')
const judul = ref('')
const deskripsi = ref('')
const loading = ref(false)

const submitForm = async () => {
  if (!judul.value.trim()) {
    alert('❌ Judul tidak boleh kosong!')
    return
  }
  if (!deskripsi.value.trim()) {
    alert('❌ Deskripsi tidak boleh kosong!')
    return
  }

  if (loading.value) return
  loading.value = true

  try {
    const payload = {
      user_id: user_id.value.trim(),
      judul: judul.value.trim(),
      deskripsi: deskripsi.value.trim()
    }

    console.log('Sending payload:', payload)

    const response = await axios.post(
      'http://localhost:8000/posts',
      payload,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    )

    alert('✅ Data berhasil disimpan!')

    user_id.value = ''
    judul.value = ''
    deskripsi.value = ''

    router.push('/tabs/tab1')

  } catch (error: any) {
    console.error('Error:', error)
    alert('❌ Error: ' + (error.response?.data?.message || error.message))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
ion-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
