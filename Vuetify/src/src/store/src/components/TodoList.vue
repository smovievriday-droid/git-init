<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1>Мой TODO List</h1>
        <v-card class="pa-4">
          <v-text-field
            v-model="newTask"
            label="Новая задача"
            @keyup.enter="addTask"
          ></v-text-field>
          <v-btn color="primary" @click="addTask">Добавить</v-btn>
        </v-card>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-list>
          <v-list-item v-for="task in tasks" :key="task.id" class="mb-2">
            <v-card width="100%" class="pa-2">
              <v-row align="center">
                <v-col>
                  <v-checkbox
                    v-model="task.completed"
                    @change="toggleTask(task.id)"
                  ></v-checkbox>
                  <span :class="{ 'text-decoration-line-through': task.completed }">
                    {{ task.text }}
                  </span>
                </v-col>
                <v-col cols="auto">
                  <v-btn icon color="error" @click="deleteTask(task.id)">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-card>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'TodoList',
  data() {
    return {
      newTask: ''
    }
  },
  computed: {
    ...mapState(['tasks'])
  },
  methods: {
    ...mapMutations(['addTask', 'toggleTask', 'deleteTask']),
    addTask() {
      if (this.newTask.trim()) {
        this.$store.commit('addTask', this.newTask.trim())
        this.newTask = ''
      }
    }
  }
}
</script>