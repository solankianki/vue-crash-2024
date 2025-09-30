<template>
  <h1>{{ name }}</h1>
  <p v-if="status === 'active'">Status is Active</p>
  <p v-else-if="status === 'pending'">Status is pending</p>
  <p v-else>Status is Inactive</p>
  <button @click="Tstatus">Toggle status</button>
</template>

<script>

export default {
  data() {
    return {
      name: 'Ankit Solanki',
      status: 'active',
    };
  },
  methods:{
    Tstatus(){
      if(this.status === 'active'){
        this.status = 'pending'
      } else if(this.status === 'pending'){
        this.status = 'inactive'
      } else {
        this.status = 'active'
      }
    }
  }
  
};
</script>