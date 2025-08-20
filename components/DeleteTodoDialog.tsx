import { useAppDispatch } from "@/store/hook";
import { deleteTodoAsync } from "@/store/slice/todoSlice";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const DeleteTodoDialog = ({
  setDeleteTodo,
  id,
}: {
  setDeleteTodo: any;
  id: string;
}) => {
  const dispatch = useAppDispatch();
  function handleDeleteTodo() {
    if (!id) return;

    dispatch(deleteTodoAsync(id));
  }

  return (
    <View className=" relative w-[90%] h-[20%] flex flex-column justify-between text-xl  z-[100000] bg-gray-50 border border-gray-300  shadow-2xl rounded-xl p-6 ">
      <Text className="text-xl text-gray-600 ">
        Are you sure you wanna delete this todo.
      </Text>
      <View className="relative flex flex-row justify-between px-6 ">
        <TouchableOpacity
          className=" bg-red-600 px-4 py-2 rounded-md text-white"
          onPress={handleDeleteTodo}
        >
          <Text className="text-white text-lg">Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="border rounded-md py-2 px-4"
          onPress={() => setDeleteTodo(false)}
        >
          <Text className="text-lg">Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DeleteTodoDialog;
