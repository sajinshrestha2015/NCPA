# ExitModal

Implemented TermsAndCondition specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/exitmodal
```

## Usage

```
import {ExitModal} from "@metlife-one/exitmodal"
          <ExitModal
            isVisible = true,
            titleText = "Are you sure you want to exit?",
            descriptionText = "You will lose the data you have entered.",
            primaryButtonText = "Exit",
            secondaryButtonText = "Continue",
            onPressClose,
            onPressBackdrop,
            onPressPrimaryButton,
            onPressSecondaryButton,
          />
```

### Props Information

| Prop name              | Datatype | Description                                       | Sample Data                               |
| ---------------------- | -------- | ------------------------------------------------- | ----------------------------------------- |
| isVisible              | boolean  | Modal state whether its open or close             | true                                      |
| titleText              | string   | Title text inside modal content                   | "Are you sure you want to exit?"          |
| descriptionText        | string   | Description text below Title inside modal content | "All data you entered will not be saved." |
| primaryButtonText      | string   | Button text for primary button (left button)      | "Exit"                                    |
| secondaryButtonText    | string   | Button text for seconary button (right button)    | "Continue"                                |
| onPressClose           | function | Function to run when pressing modal close button  | () => setIsOpen(false)                    |
| onPressBackdrop        | function | Function to run when pressing modal backdrop      | () => setIsOpen(false)                    |
| onPressPrimaryButton   | function | Function to run when pressing primary button      | () => navigation.navigate("Home")         |
| onPressSecondaryButton | function | Function to run when pressing secondary button    | () => setIsOpen(false)                    |

[metlife ui standard]: https://xd.adobe.com/view/63a5debf-e685-4433-aa65-b7405931a965-36f6/screen/97ca76b6-39f5-487a-9359-2862a91cb974/specs/
