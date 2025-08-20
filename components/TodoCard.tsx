import { PRIORITY_STYLES } from "@/app/constants";
import { useAppDispatch } from "@/store/hook";
import { toggleTodoCompletedAsync } from "@/store/slice/todoSlice";
import { Checkbox } from "expo-checkbox";
import { Edit, Trash } from "lucide-react-native";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import AddNewTodo from "./AddNewTodo";
import CustomModal from "./CustomModal";
import DeleteTodoDialog from "./DeleteTodoDialog";

const TodoCard = ({ todoData }: { todoData: any }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [deleteTodoId, setDeleteTodoId] = useState<string | null>(null);

  const dispatch = useAppDispatch();

  const { title, content, priority, completed, id } = todoData;

  function handleCheckboxChange() {
    dispatch(toggleTodoCompletedAsync(id));
  }

  return (
    <View
      className={`rounded-xl p-4 mb-4 shadow-xl relative ${
        completed ? "bg-gray-200" : "bg-white"
      }`}
    >
      {completed && (
        <View className="absolute w-full h-1 top-10 left-0  opacity-80"></View>
      )}

      <View className="flex flex-row gap-4 items-start">
        <Checkbox
          value={completed}
          color={completed ? "#0ea4a4" : undefined}
          onValueChange={handleCheckboxChange}
        />

        <View className="flex-1">
          <Text
            className={`font-bold text-lg ${
              completed ? "text-gray-400" : "text-black"
            }`}
          >
            {title}
          </Text>
          <Text className="text-sm mt-1">{content}</Text>
        </View>
      </View>

      <View className="flex flex-row justify-between items-center mt-4">
        <Text
          className={`text-sm font-bold px-3 py-1 rounded-2xl capitalize ${
            PRIORITY_STYLES[priority as "low" | "medium" | "high"]
          }`}
        >
          {priority}
        </Text>

        <View className="flex flex-row gap-4">
          <TouchableOpacity onPress={() => setIsEdit(true)}>
            <Edit strokeWidth={1} size={20} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setDeleteTodoId(todoData.id)}>
            <Trash strokeWidth={1} size={20} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Edit Modal */}
      <CustomModal visible={isEdit} onRequestClose={() => setIsEdit(false)}>
        <View className="flex-1 bg-gray-800/50 bg-opacity-50 justify-center items-center">
          <AddNewTodo
            isEdit={true}
            editTodoData={todoData}
            setCloseDialog={setIsEdit}
          />
        </View>
      </CustomModal>

      {/* Delete Modal */}

      <CustomModal
        visible={!!deleteTodoId}
        onRequestClose={() => setDeleteTodoId(null)}
      >
        <View className="flex-1 bg-gray-800/50 bg-opacity-50 justify-center items-center">
          <DeleteTodoDialog
            id={deleteTodoId!}
            setDeleteTodo={setDeleteTodoId}
          />
        </View>
      </CustomModal>
    </View>
  );
};

export default TodoCard;
