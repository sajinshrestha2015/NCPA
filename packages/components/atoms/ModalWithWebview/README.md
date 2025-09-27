# ModalWithWebview

## Installation

```
npm install @metlife-one/modalwithwebview

```

or

```
yarn  add  @metlife-one/modalwithwebview

```

## Usage

```
     <ModalWithWebview
      showModal={showModal}
      clickHandler={clickHandler}
      showBackArrow={showOTP}
      backHandler={backHandler}
      hyperlink={ 'https://www.metlife.com.np/en/support/contact-us/metlife-addresses/' }
      modalTitle={'Locations'}
    >
    </ModalWithWebview>
```

### Props Information

| Prop name     | Datatype | Description                                     | Sample Data               |
| ------------- | -------- | ----------------------------------------------- | ------------------------- |
| showModal     | bool     | showModal to display/hide the modal/overlay     | showModal={true}          |
| children      | any      | accepts any child component                     | <Login/>                  |
| showBackArrow | bool     | to handle show/hide of back arrow on customodal |                           |
| clickHandler  | function | toggles the hide/show bool value                |                           |
| modalTitle    | string   | title of the modal                              | 'Locations'               |
| hyperlink     | string   | url of website                                  | 'https://www.metlife.com' |
