# CAROUSEL

Implemented ImageTextIconCard specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/imagetexticoncard

```

or

```
yarn  add  @metlife-one/imagetexticoncard

```

## Usage

```
   <ImageTextIconCard
            cardTitle={`title`}
            description={`description`}
            footerText={`Product details`}
            icon={<asset>}
            onPress={() => {}}
            ContainerStyle={{ <styles> }}
          ></ImageTextIconCard>
```

### Props Information

| Prop name      | Datatype | Description                                   | Sample Data                     |
| -------------- | -------- | --------------------------------------------- | ------------------------------- |
| cardTitle      | string   | title display on carousel section             | "Life Care"                     |
| description    | string   | description display                           | "Provides Coverage etc etc etc" |
| onPress        | function | event handler when card is clicked            | () => function()                |
| icon           | url      | accepts any icon link, defaults to agent icon | "../images/123.png "            |
| footerText     | string   | CTA button footer text                        | 'Product Details                |
| ContainerStyle | object   | css passthrough for Card wrapper              | {width: 268}                    |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/ba415718-6905-454f-a502-981b3676c7e7/specs/
