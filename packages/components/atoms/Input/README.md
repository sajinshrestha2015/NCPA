# Input

Implement custom input specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/input
```

## Usage

```
            <Input
              value={value}
              icon={customIcon}
              secureTextEntry={true || false}
              label={"Label here"}
              description={"Description here"}
              keyboardType={"default" || "number-pad" || "phone-pad"}
              isDisabled={true || false}
              isError={true || false}
              errorMessage={"Error message here"}
              onPressIcon={onPressIcon}
              onChangeText={onChangeText}
            />
```

### Props Information

| Prop name       | Datatype | Description                                                                                                                                              | Sample Data                                           |
| --------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| value           | string   | The value to show for the text input. Input is a controlled component, which means the native value will be forced to match this value prop if provided. | username                                              |
| icon            | image    | Source of custom icon to be displayed at the right side of the input field                                                                               | heartconnect                                          |
| secureTextEntry | boolean  | Mask input field. Commonly used for password field.                                                                                                      | "****\*****"                                          |
| label           | string   | Text to display as label                                                                                                                                 | "Please enter your email"                             |
| description     | string   | Addtitional text to display as description below the input field                                                                                         | "Please enter amount between Rs200,000 and Rs300,000" |
| keyboardType    | string   | Specify which keyboard to open.                                                                                                                          | "phone-pad"                                           |
| isDisabled      | boolean  | Input field disabled state                                                                                                                               | true                                                  |
| isError         | boolean  | Input field error state                                                                                                                                  | true                                                  |
| errorMessage    | string   | Text to display under input field as error message, text in red                                                                                          | "Email is required"                                   |
| onPressIcon     | function | Callback function to run when custom icon is pressed                                                                                                     | () => setIsModalOpen(true)                            |
| onChangeText    | function | Callback function to run when input field is change. Returns string.                                                                                     | (text) => **DEV** && console.log(text)                |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/8963a7a3-4805-429b-a90f-4d2ad7906b51/specs/
