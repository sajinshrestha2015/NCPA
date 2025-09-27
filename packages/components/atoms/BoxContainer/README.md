# Button

Implement pill specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/pill
```

## Usage

```
        <Pill
          text="Pill"
          onPress={onPress}
          type="retainBg"
          iconType="filter"
          iconPosition="right"
        />
```

### Props Information

| Prop name    | Datatype | Description                                                 | Sample Data                    |
| ------------ | -------- | ----------------------------------------------------------- | ------------------------------ |
| text         | string   | text to display on pill                                     | "filter"                       |
| onPress      | function | event handler when pill is clicked                          | () => function()               |
| type         | string   | to control the type of icon to display, default: ""         | "" or "retainBg" or "hlBorder" |
| iconType     | string   | to control the icon to display                              | "" or "cancel" or "filter"     |
| iconPosition | string   | to control position of icon, default: "left", left or right | right                          |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/d3fc2b72-7449-47de-94e4-5c2533c9f504/specs/
