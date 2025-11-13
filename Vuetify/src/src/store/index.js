import { createStore } from 'vuex'

export default createStore({
  state: {
    tasks: []
  },
  mutations: {
    addTask(state, task) {
      state.tasks.push({ id: Date.now(), text: task, completed: false })
    },
    toggleTask(state, id) {
      const task = state.tasks.find(t => t.id === id)
      if (task) task.completed = !task.completed
    },
    deleteTask(state, id) {
      state.tasks = state.tasks.filter(t => t.id !== id)
    }
  }
})