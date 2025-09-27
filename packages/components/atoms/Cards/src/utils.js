export const handlePress = ({
  onPress = (event) => {},
  value = "",
  onValueChange = (value = "") => {},
  event,
}) => {
  onValueChange ? onValueChange(value) : onPress?.(event);
};

export const isChecked = ({
  value = "",
  status = "checked" || "unchecked",
  contextValue = "",
}) => {
  if (contextValue !== undefined && contextValue !== null) {
    return contextValue === value ? "checked" : "unchecked";
  } else {
    return status;
  }
};
