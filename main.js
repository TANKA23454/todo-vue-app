const { createApp, ref, computed, watch } = Vue;

const app = createApp({
  setup() {
    // Состояние
    const tasks = ref([]);
    const newTask = ref('');
    const currentFilter = ref('Все');

    // Фильтры
    const filters = ['Все', 'Активные', 'Выполненные'];

    // Вычисляемые свойства
    const filteredTasks = computed(() => {
      if (currentFilter.value === 'Активные') {
        return tasks.value.filter(task => !task.completed);
      } else if (currentFilter.value === 'Выполненные') {
        return tasks.value.filter(task => task.completed);
      }
      return tasks.value;
    });

    const completedCount = computed(() => {
      return tasks.value.filter(task => task.completed).length;
    });

    // Методы
    const addTask = () => {
      if (newTask.value.trim() === '') return;
      tasks.value.push({
        id: Date.now(),
        text: newTask.value.trim(),
        completed: false
      });
      newTask.value = '';
    };

    const deleteTask = (id) => {
      tasks.value = tasks.value.filter(task => task.id !== id);
    };

    const clearCompleted = () => {
      tasks.value = tasks.value.filter(task => !task.completed);
    };

    // Сохранение в localStorage
    watch(tasks, (newTasks) => {
      localStorage.setItem('tasks', JSON.stringify(newTasks));
    }, { deep: true });

    // Загрузка из localStorage при монтировании
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      tasks.value = JSON.parse(savedTasks);
    }

    return {
      tasks,
      newTask,
      currentFilter,
      filters,
      filteredTasks,
      completedCount,
      addTask,
      deleteTask,
      clearCompleted
    };
  }
});

app.mount('#app');