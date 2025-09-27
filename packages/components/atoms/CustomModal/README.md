# Custommodal

## Installation

```
npm install @metlife-one/custommodal

```

or

```
yarn  add  @metlife-one/custommodal

```

## Usage

```
     <CustomModal
      showModal={showModal}
      clickHandler={clickHandler}
      showBackArrow={false}
    >
    {children}
    </CustomModal>
```

### Props Information

| Prop name     | Datatype | Description                                     | Sample Data      |
| ------------- | -------- | ----------------------------------------------- | ---------------- |
| showModal     | bool     | showModal to display/hide the modal/overlay     | showModal={true} |
| children      | any      | accepts any child component                     | <Login/>         |
| showBackArrow | bool     | to handle show/hide of back arrow on customodal |                  |
| clickHandler  | function | toggles the hide/show bool value                |                  |
