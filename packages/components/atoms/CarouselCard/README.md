# CAROUSEL

Implemented CAROUSEL specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/carouselcard

```

or

```
yarn  add  @metlife-one/carouselcard

```

## Usage

```
  <CarouselCard
        title = "<something>"
        button = "<see all>"
        clickHandler={fn()}
   >
   {children}
   </CarouselCard>
```

### Props Information

| Prop name    | Datatype | Description                                                               | Sample Data        |
| ------------ | -------- | ------------------------------------------------------------------------- | ------------------ |
| title        | string   | title display on carousel section                                         | "Helpful Resource" |
| button       | string   | subtitle display side of carousel section, only appears if there is value | "See all"          |
| clickHandler | function | event handler when subtitle is clicked                                    | () => function()   |
| children     | any      | accepts any child component                                               | <EntryCard />      |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/c218fb61-a8eb-4fe1-ad85-8f3acfba5b85/specs/
