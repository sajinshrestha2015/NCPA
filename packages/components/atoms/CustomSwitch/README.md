# CUSTOMSWITCH

Implemented SWITCH specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/customswitch
```

## Usage

```
  <CustomSwitch
        isEnabled={location}
        toggleSwitch={setLocation}
        label={"Backgrund App Refresh"}
   />
```

### Props Information

| Prop name     | Datatype | Description                                          | Sample Data             |
| ------------- | -------- | ---------------------------------------------------- | ----------------------- |
| Label         | string   | text to display on Label                             | "Backgrund App Refresh" |
| onValueChange | function | event handler when Switch is clicked                 | () => function()        |
| isEnabled     | bool     | flag to control the Switch ui. default value {false} | true                    |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/specs/
