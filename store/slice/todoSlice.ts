import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
interface Todos {
  title: string;
  content: string;
  priority: "high" | "medium" | "low";
  id: string;
  completed: boolean;
}
interface TodoList {
  todoList: Todos[];
}
const initialState: TodoList = {
  todoList: [],
};

const STORAGE_KEY = "todos";

// load todos from storage
export const loadTodos = createAsyncThunk("todos/loadTodos", async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error, "error occured");
    throw error;
  }
});

// add new todo and persist
export const addNewTodoAsync = createAsyncThunk(
  "todos/addNewTodoAsync",
  async (newTodo: Todos, { getState }) => {
    try {
      const state = getState() as { todos: TodoList };
      const updatedTodo = [...state.todos.todoList, newTodo];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodo));
      return newTodo;
    } catch (error) {
      console.log(error, "error detail");
      throw error;
    }
  }
);

export const toggleTodoCompletedAsync = createAsyncThunk(
  "todos/toggleTodoCompleted",
  async (id: string, { getState }) => {
    try {
      const state = getState() as { todos: TodoList };
      console.log(state.todos.todoList, "state");
      const updatedList = state.todos.todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      );
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      return updatedList;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);
// update todo and persist

export const editTodoAsync = createAsyncThunk(
  "todos/editTodoAsync",
  async (updateTodo: Todos, { getState }) => {
    try {
      const state = getState() as { todos: TodoList };
      const updatedList = state.todos.todoList.map((item) =>
        item.id === updateTodo.id ? updateTodo : item
      );
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      return updateTodo;
    } catch (error) {
      console.log(error, "an error occured");
      throw error;
    }
  }
);

export const deleteTodoAsync = createAsyncThunk(
  "todos/deleteTodoAsync",
  async (id: string, { getState }) => {
    try {
      const state = getState() as { todos: TodoList };
      const updatedList = state.todos.todoList.filter((item) => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      return id;
    } catch (error) {
      console.log(error, "an error occured");
      throw error;
    }
  }
);
const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addNewTodo: (state, action: PayloadAction<Todos>) => {
      state.todoList.push(action.payload);
    },
    editTodo: (state, action: PayloadAction<Todos>) => {
      const idx = state.todoList.findIndex(
        (item) => item.id === action.payload.id
      );
      if (idx !== -1) {
        state.todoList[idx] = action.payload;
      }
    },
    deleteTodo: (state, action: PayloadAction<String>) => {
      state.todoList = state.todoList.filter(
        (item) => item.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addNewTodoAsync.fulfilled, (state, action) => {
      state.todoList.push(action.payload);
    });
    builder.addCase(editTodoAsync.fulfilled, (state, action) => {
      const idx = state.todoList.findIndex(
        (item) => item.id === action.payload.id
      );
      if (idx !== -1) {
        state.todoList[idx] = action.payload;
      }
    });
    builder.addCase(deleteTodoAsync.fulfilled, (state, action) => {
      state.todoList = state.todoList.filter(
        (item) => item.id !== action.payload
      );
    });
    builder.addCase(toggleTodoCompletedAsync.fulfilled, (state, action) => {
      state.todoList = action.payload;
    });
    builder.addCase(loadTodos.fulfilled, (state, action) => {
      state.todoList = action.payload;
    });
  },
});

export const { addNewTodo, editTodo, deleteTodo } = todoSlice.actions;

export default todoSlice.reducer;
