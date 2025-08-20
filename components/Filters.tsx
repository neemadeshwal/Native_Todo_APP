import { TODO_STATUS_ARRAY } from "@/app/constants";
import React, { useState } from "react";
import { TextInput, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

interface FilterProps {
  filterDropDownValue: "all" | "pending" | "completed";
  setFilterDropDownValue: React.Dispatch<
    React.SetStateAction<"all" | "pending" | "completed">
  >;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}
const Filters = ({
  filterDropDownValue,
  setFilterDropDownValue,
  searchTerm,
  setSearchTerm,
}: FilterProps) => {
  const [filterDropDownOpen, setFilterDropDownOpen] = useState(false);

  const [priorityValuesArr, setPriorityValuesArr] = useState(TODO_STATUS_ARRAY);
  return (
    <View className="flex flex-column gap-4 ">
      <TextInput
        value={searchTerm}
        onChangeText={(val) => setSearchTerm(val)}
        placeholder="Search "
        className="px-4 py-4 bg-white text-2xl  rounded-md border"
      />
      <View className="text-xl">
        <DropDownPicker
          open={filterDropDownOpen}
          value={filterDropDownValue}
          setOpen={setFilterDropDownOpen}
          setValue={(value) => {
            setFilterDropDownValue(value);
          }}
          items={priorityValuesArr}
          setItems={setPriorityValuesArr}
          placeholder="select priority"
        />
      </View>
    </View>
  );
};

export default Filters;
