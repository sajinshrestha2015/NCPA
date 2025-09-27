# MetLifeOne Checkbox

Implement custom checkbox specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/metlife-one-checkbox
```

## Usage

```
            <Checkbox
              value,
              children,
              isChecked = false,
              isDisabled = false,
              isError = false,
              errorMessage = "",
              onCheck = (checked = true) => {},
              onCheckWithValue = (value) => {},
            />
```

### Props Information

| Prop name        | Datatype        | Description                                                                                | Sample Data                                  |
| ---------------- | --------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------- |
| value            | any             | The value that is assigned when user checked the checkbox.                                 | 'Male'                                       |
| children         | React.ReactNode | Children components                                                                        | React.Children                               |
| isChecked        | boolean         | Checkbox checked state                                                                     | true                                         |
| isDisabled       | boolean         | Checkbox disabled state                                                                    | true                                         |
| isError          | boolean         | Checkbox error state                                                                       | true                                         |
| errorMessage     | string          | Text to display under checkbox as error message                                            | "Selection is required"                      |
| onCheck          | function        | Callback function that returns isChecked state. Returns boolean value                      | (checked) => **DEV** && console.log(checked) |
| onCheckWithValue | function        | Callback function that returns value provided value is passed as prop. Returns value type. | (value) => **DEV** && console.log(value)     |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/816a5026-cbd4-4e3d-b051-d7badf66ae7e/
