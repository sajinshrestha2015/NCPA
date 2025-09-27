# ShortcutCarousel

Implemented TermsAndCondition specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/shortcutcarousel
```

## Usage

```
import {ShortcutCarousel} from "@metlife-one/shortcutcarousel"
          <ShortcutCarousel
            style={{ marginTop: 25, marginBottom: 30 }}
            navigation={navigation}
            data={shortcuts}
            showIndicator={true}
          />
```

### Props Information

| Prop name     | Datatype | Description                                                        | Sample Data                                                              |
| ------------- | -------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| style         | object   | Custom styles for ShortcutCarousel container                       | {{marginTop: 20}}                                                        |
| navigation    | object   | Forward navigation prop for navigation functionality               | navigation                                                               |
| data          | array    | Array of shortcut data. Consists of title, icon and navigation key | [{title: "Become an Agent, icon: agentIcon, navigate: "BecomeAgentPage}] |
| showIndicator | boolean  | Option to show swipe indicator                                     | "Please Agree to terms and conditions"                                   |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/c218fb61-a8eb-4fe1-ad85-8f3acfba5b85/specs/
