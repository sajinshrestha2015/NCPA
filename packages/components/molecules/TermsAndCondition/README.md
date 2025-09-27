# DIALOGBOX

Implemented TermsAndCondition specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/termsandcondition
```

## Usage

```
import {TermsAndCondition, PopupTandC} from "@metlife-one/termsandcondition"

<!-- state control / validation check -->
  const [checked, setChecked] = useState(false);
<!-- <View> Wrapper for size -->
  <TermsAndCondition
            onCheck={(value) => {
              __DEV__ && console.log(value);
              setChecked(!checked);
                <!-- boolen state change for checkbox / validation -->
            }}
            isChecked={checked}
          />
<!-- </View> -->

<!-- for using the "terms and condition" & "Privacy Statement" phrase with popup -->
<PopupTandC type='tnc' style={{style here!}} />
```

### Props Information

| Prop name        | Datatype | Description                                                                                | Sample Data                                  |
| ---------------- | -------- | ------------------------------------------------------------------------------------------ | -------------------------------------------- |
| isChecked        | boolean  | Checkbox checked state                                                                     | true                                         |
| isDisabled       | boolean  | Checkbox disabled state                                                                    | true                                         |
| isError          | boolean  | Checkbox error state                                                                       | true                                         |
| errorMessage     | string   | Text to display under checkbox as error message                                            | "Please Agree to terms and conditions"       |
| onCheck          | function | Callback function that returns isChecked state. Returns boolean value                      | (checked) => **DEV** && console.log(checked) |
| onCheckWithValue | function | Callback function that returns value provided value is passed as prop. Returns value type. | (value) => **DEV** && console.log(value)     |
| value            | any      | The value that is assigned when user checked the checkbox.                                 | 'Terms and condition'                        |
| style            | object   | To style the phrase without checkbox                                                       | {fontSize: 10}                               |
| type             | string   | to set the type of popup (terms and condition = 'tnc' , privacy statement = 'privacy')     | 'privacy'                                    |

[metlife ui standard]: https://xd.adobe.com/view/7cfc7e58-5169-44d1-9a8b-8040e8331b62-29af/screen/5c56695b-f1a3-4a9b-8b2d-07d0f68589f8/specs/
