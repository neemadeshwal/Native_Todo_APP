import { useAppDispatch } from "@/store/hook";
import { addNewTodoAsync, editTodoAsync } from "@/store/slice/todoSlice";
import { X } from "lucide-react-native";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
const PriorityValuesArray = [
  {
    label: "High",
    value: "high",
  },
  {
    label: "Medium",
    value: "medium",
  },
  {
    label: "Low",
    value: "low",
  },
];

interface todoData {
  title: string;
  content: string;
  priority: "high" | "medium" | "low";
}

const AddNewTodo = ({
  setCloseDialog,
  isEdit,
  editTodoData,
}: {
  setCloseDialog: any;
  isEdit?: boolean;
  editTodoData?: any;
}) => {
  const [priorityDialogOpen, setPriorityDialogOpen] = useState(false);
  const [priorityItems, setPriorityItems] = useState(PriorityValuesArray);
  const [todoData, setTodoData] = useState<todoData>({
    title: isEdit && editTodoData.title ? editTodoData.title : "",
    content: isEdit && editTodoData.content ? editTodoData.content : "",
    priority: isEdit && editTodoData.priority ? editTodoData.priority : "low",
  });
  const [isTitleFilled, setIsTitleFilled] = useState(false);

  const dispatch = useAppDispatch();
  const handleTodo = () => {
    if (!todoData.title) {
      setIsTitleFilled(true);
      return;
    }
    try {
      if (isEdit) {
        dispatch(editTodoAsync({ ...editTodoData, ...todoData }));
      } else {
        dispatch(
          addNewTodoAsync({
            ...todoData,
            id: Date.now().toString(),
            completed: false,
          })
        );
      }
      resetForm();
      setCloseDialog(false);
    } catch (error) {
      console.log(error);
    }
  };

  const resetForm = () => {
    setTodoData({
      title: "",
      content: "",
      priority: "low",
    });
  };

  return (
    <View className="  relative w-[90%] h-[90%] z-100 bg-white  shadow-xl rounded-3xl p-4">
      <TouchableOpacity
        onPressIn={() => {
          setCloseDialog(false);
        }}
        className="right-4 top-4  z-50 absolute "
      >
        <X strokeWidth={1} size={25} />
      </TouchableOpacity>
      <View>
        {isTitleFilled && (
          <Text className="text-center text-red-500 text-lg lowercase">
            Title is required
          </Text>
        )}
        <View>
          <Text className="text-2xl pt-3 font-bold mb-4 capitalize">
            {isEdit ? "Edit todo" : "Add new todo"}
          </Text>
        </View>
        <View className="py-4 flex flex-column gap-3">
          <Text className={`text-primary  font-bold text-light-500 text-lg `}>
            Title
          </Text>
          <TextInput
            onChangeText={(value) =>
              setTodoData((prevVal) => ({ ...prevVal, title: value }))
            }
            value={todoData.title}
            placeholder="enter title"
            className={`border border-2 rounded-lg px-4 py-3 text-lg `}
          />
        </View>
        <View className="py-4 flex flex-column gap-3">
          <Text className="font-bold text-primary  color-light-500">
            Content
          </Text>
          <TextInput
            value={todoData.content}
            onChangeText={(value) =>
              setTodoData((prevVal) => ({ ...prevVal, content: value }))
            }
            placeholder="enter content"
            className="border border-2 rounded-lg px-4 py-3 text-lg "
          />
        </View>
        <View className="z-[100] mb-[100px] flex flex-column gap-4">
          <Text>Priority</Text>
          <DropDownPicker
            open={priorityDialogOpen}
            value={todoData.priority}
            setOpen={setPriorityDialogOpen}
            setValue={(value) => {
              setTodoData((prevVal) => {
                const actualValue =
                  typeof value === "function" ? value(prevVal.priority) : value;

                return { ...prevVal, priority: actualValue };
              });
            }}
            items={priorityItems}
            setItems={setPriorityItems}
            placeholder="select priority"
          />
        </View>
        <TouchableOpacity
          onPress={handleTodo}
          className="w-full bg-primary bg-primary rounded-lg px-4 py-3  "
        >
          <Text className="text-center text-white text-lg font-bold">
            {isEdit ? "Edit" : "Add"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddNewTodo;
