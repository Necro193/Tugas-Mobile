<template>
    <div class="card">
        <div class="header">
              <ion-card-title>Post Id {{id}}</ion-card-title>
             <ion-card-subtitle>User Id {{ postsid }}</ion-card-subtitle>
        </div>
        <ion-card-content>
            <h1>{{ title }}</h1>
            <p>{{ subtitle }}</p>
            
             <slot>
                
             </slot>
        </ion-card-content>
    </div>
</template>

<script setup lang="ts">
defineProps({
    title: String,
    subtitle: String,
    id: Number,
    postsid: Number,
});
</script>

<style>

.card{
    border: 1px solid #ccc;
 max-width: 500px;
 max-height: 600px;
 margin: 15px;
 padding: 1rem;
 border-radius: 1rem;
}

ion-card-content {
    padding: 1.5rem;
    font-family: Arial, Helvetica, sans-serif;
    
}

ion-card-title {
    font-size: 20px;
    
}
ion-card-subtitle {
    font-size: 16px;
   
}

p {
    font-size: 14px;
    line-height: 1.5;
}



</style>