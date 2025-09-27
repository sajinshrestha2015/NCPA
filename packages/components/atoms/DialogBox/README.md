# DIALOGBOX

Implemented Dialog Box specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/dialogbox
```

## Usage

```
  <DialogBox
    value={value}
    placeHolder="Type something"
   />
```

### Props Information

| Prop name     | Datatype | Description                                          | Sample Data             |
| ------------- | -------- | ---------------------------------------------------- | ----------------------- |
| value         | string   | value in the dialog box                              | "enter the value into " |
| placeHolder   | string   | placeholder value to display                         | "type something"        |
| style         | object   | style sheet object for the dialog box ui             | { padding: 10 }         |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/specs/
