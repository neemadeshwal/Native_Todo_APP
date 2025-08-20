import React from "react";
import { Modal, View } from "react-native";

type CustomModalProps = {
  visible: boolean;
  onRequestClose: () => void;
  children: React.ReactNode;
};

const CustomModal = ({
  visible,
  onRequestClose,
  children,
}: CustomModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose}
    >
      <View className="flex-1 bg-gray-800/50 bg-opacity-50 justify-center items-center">
        {children}
      </View>
    </Modal>
  );
};

export default CustomModal;
