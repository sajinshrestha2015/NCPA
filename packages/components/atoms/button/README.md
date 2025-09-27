# Button

Implement button specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/button
```

## Usage

```
<Button
  text="Sign In"
  onPress={onLoginButtonPress}
  primary={true}
  whiteReversed={false}
/>
```
### Props Information
| Prop name | Datatype | Description | Sample Data |
|-----------|----------|-------------|-------------|
| text | string | text to display on button | "submit" |
| onPress | function | event handler when button is clicked | () => function() |
| primary | bool | flag to control the button ui. default value {true} | true |
| whiteReversed | bool | flag to control the button ui. default value {false} | true |

[metlife ui standard]:https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/specs/
