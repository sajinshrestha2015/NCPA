# ExitModal

Implemented TermsAndCondition specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/registermodal
```

## Usage

```
import {RegisterModal} from "@metlife-one/registermodal"
          <RegisterModal
            isOpen = false,
            titleText = "Want to register?",
            descriptionText = "You will navigate to register screen.",
            primaryButtonText = "Register",
            onPressClose,
            onPressPrimaryButton,
          />
```

### Props Information

| Prop name            | Datatype | Description                                       | Sample Data                            |
| -------------------- | -------- | ------------------------------------------------- | -------------------------------------- |
| isOpen               | boolean  | Modal state whether its open or close             | true                                   |
| titleText            | string   | Title text inside modal content                   | "Want to register"                     |
| descriptionText      | string   | Description text below Title inside modal content | "You will navigate to register screen" |
| primaryButtonText    | string   | Button text for primary button                    | "Register"                             |
| onPressClose         | function | Function to run when pressing modal close button  | () => setIsOpen(false)                 |
| onPressPrimaryButton | function | Function to run when pressing primary button      | () => navigation.navigate("Home")      |

[metlife ui standard]: https://xd.adobe.com/view/63a5debf-e685-4433-aa65-b7405931a965-36f6/screen/97ca76b6-39f5-487a-9359-2862a91cb974/specs/
