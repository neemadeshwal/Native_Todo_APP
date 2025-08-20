import AddNewTodo from "@/components/AddNewTodo";
import Filters from "@/components/Filters";
import TodoCard from "@/components/TodoCard";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { loadTodos } from "@/store/slice/todoSlice";
import { Plus } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  FlatList,
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [loading, setLoading] = useState(true);
  const [addNewTodoDialog, setAddNewTodoDialog] = useState<boolean>(false);
  const [filterDropDownValue, setFilterDropDownValue] = useState<
    "all" | "completed" | "pending"
  >("all");
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useAppDispatch();

  const todos = useAppSelector((state) => state.todos.todoList);

  useEffect(() => {
    dispatch(loadTodos()).finally(() => setLoading(false));
  }, [dispatch]);

  const filteredTodos = () => {
    return todos.filter((item) => {
      // Filter based on dropdown value
      if (filterDropDownValue === "completed" && !item.completed) return false;
      if (filterDropDownValue === "pending" && item.completed) return false;

      // Filter based on search term (case insensitive match against title or content)
      if (
        searchTerm.trim() !== "" &&
        !(
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.content.toLowerCase().includes(searchTerm.toLowerCase())
        )
      ) {
        return false;
      }

      return true;
    });
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading todos...</Text>
      </View>
    );
  }
  return (
    <View className="w-full h-full  bg-[#FFFFF0]">
      <View className="justify-center items-center">
        <ImageBackground
          className="w-full h-32"
          source={require("../assets/images/bgcounter.jpg")}
          resizeMode="cover"
        >
          {/* Overlay */}
          <View className="absolute inset-0 bg-black opacity-50" />

          {/* Content */}
          <View className="absolute inset-0 justify-center items-center">
            <Text className="text-white font-poppins-bold font-bold text-6xl ">
              To do app
            </Text>
          </View>
        </ImageBackground>
      </View>

      <View className=" px-4 py-4">
        <View className="flex flex-row  justify-between w-full items-center">
          <Text className="font-bold text-3xl">Tasks</Text>
          <TouchableOpacity
            onPress={() => setAddNewTodoDialog((prevVal) => !prevVal)}
            className="justify-center cursor-pointer items-center flex flex-row gap-3 py-3 bg-[#0ea4a4ff] px-2 rounded-md"
          >
            <Plus className="text-white" color="white" />
            <Text className="  font-bold text-xl  text-white ">Add Task</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="px-4">
        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setFilterDropDownValue={setFilterDropDownValue}
          filterDropDownValue={filterDropDownValue}
        />
      </View>

      <View className="px-6 py-8 flex-1 flex-column gap-4">
        {filteredTodos().length == 0 && (
          <Text className="text-center  text-gray-500 text-2xl capitalize font-bold">
            No todos. Add one
          </Text>
        )}
        <FlatList
          data={filteredTodos()}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TodoCard todoData={item} />}
        />
      </View>

      {addNewTodoDialog && (
        <Modal
          visible={addNewTodoDialog}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setAddNewTodoDialog(false)}
        >
          <View className="h-full bg-gray-800/50 absolute left-0 top-0 w-full z-50  rounded-lg justify-center items-center">
            <AddNewTodo setCloseDialog={setAddNewTodoDialog} />
          </View>
        </Modal>
      )}
    </View>
  );
}
