# CUSTOMRADIOBUTTON

Implemented SWITCH specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/customradiobutton
```

## Usage

```
   <CustomRadioButton
          title={"Select Gender?"}
          RadioInfo={["male", "female"]}
          isSelected={false}
        />
```

### Props Information

| Prop name     | Datatype | Description                                                       | Sample Data                  |
| ------------- | -------- | ----------------------------------------------------------------- | ---------------------------- |
| title         | string   | text to display on Label                                          | "How are you feeling today?" |
| onValueChange | function | event handler when Switch is clicked                              | () => function()             |
| isSelected    | bool     | flag to control the err of radio button ui. default value {false} | true                         |
| RadioInfo     | object   | Info to display radio buttons on UI.                              |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/specs/
