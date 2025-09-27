# LogoutModal

Implemented Logout Modal according to MetLife Design.<br />

## Installation

```
yarn install @metlife-one/logoutmodal
```

## Usage

```
import {LogoutModal} from "@metlife-one/logoutmodal"
          <ExitModal
            isVisible = true,
            onPressClose,
            onPressBackdrop,
            onPressCancel,
            onPressLogout
          />
```

### Props Information

| Prop name       | Datatype | Description                                      | Sample Data            |
| --------------- | -------- | ------------------------------------------------ | ---------------------- |
| isVisible       | boolean  | Modal state whether its open or close            | true                   |
| onPressClose    | function | Function to run when pressing modal close button | () => setIsOpen(false) |
| onPressBackdrop | function | Function to run when pressing modal backdrop     | () => setIsOpen(false) |
| onPressCancel   | function | Function to run when pressing primary button     | () => setIsOpen(false) |
| onPressLogout   | function | Function to run when pressing secondary button   | () => await logout()   |
