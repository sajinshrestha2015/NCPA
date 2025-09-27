# IMPORTANT: This checkbox component is the legacy version. The updated implementation is in "@metlife-one/metlife-one-checkbox"

Implement button specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/checkbox
```

## Usage

```
import { CheckBox as MetCheckBox } from '@metlife-apac/checkbox';

<MetCheckBox 
  text="Remember Me" 
  disabled={false} 
  checked={true} 
  required={false} />

```
### Props Information
| Prop name | Datatype | Description | Sample Data |
|-----------|----------|-------------|-------------|
| text | string | text to display on button | "Remember Me" |
| onPress | function | event handler when button is clicked | () => function() |
| disabled | bool | flag to control the checkbox ui. default value {false} | true |
| checked | bool | flag to control if checkbox is ticked upon render. default value {false} | true |
| required | bool | flag to control if checkbox is required to be ticked. error msg will prompt out if not. default value {false} | true |

[metlife ui standard]:https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/6fe69129-db73-4ec7-96d9-775b1be1379c/specs/
