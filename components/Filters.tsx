import React, { useState } from "react";
import { TextInput, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

const PriorityValuesArray = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Completed",
    value: "completed",
  },
  {
    label: "Pending",
    value: "pending",
  },
];

const Filters = ({
  filterDropDownValue,
  setFilterDropDownValue,
  searchTerm,
  setSearchTerm,
}: any) => {
  const [filterDropDownOpen, setFilterDropDownOpen] = useState(false);

  const [priorityValuesArr, setPriorityValuesArr] =
    useState(PriorityValuesArray);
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
