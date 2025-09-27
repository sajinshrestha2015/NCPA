# NoNetworkModal

Implemented No Network Error specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/nonetworkmodal
```

## Usage

```
import {NoNetworkModal} from "@metlife-one/nonetworkmodal"
          <NoNetworkModal
            isOpen = false,
            onPress={() => setIsOpen(false)}
          />
```

### Props Information

| Prop name | Datatype | Description                           | Sample Data            |
| --------- | -------- | ------------------------------------- | ---------------------- |
| isOpen    | boolean  | Modal state whether its open or close | true                   |
| onPress   | function | Function to run when pressing retry   | () => setIsOpen(false) |
