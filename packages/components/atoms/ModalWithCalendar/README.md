# Custommodal

## Installation

```
npm install @metlife-one/modalwithcalendar

```

or

```
yarn  add  @metlife-one/modalwithcalendar

```

## Usage

```
     <ModalWithCalendar
      showModal={showModal}
      clickHandler={clickHandler}
      showBackArrow={showOTP}
      backHandler={backHandler}
      modalTitle={'Calendar'}
      selectorStartingYear={2010}
      onSelectedChange={(date) => __DEV__ && console.log(date)}
    >
    </ModalWithCalendar>
```

### Props Information

| Prop name            | Datatype | Description                                     | Sample Data      |
| -------------------- | -------- | ----------------------------------------------- | ---------------- |
| showModal            | bool     | showModal to display/hide the modal/overlay     | showModal={true} |
| children             | any      | accepts any child component                     | <Login/>         |
| showBackArrow        | bool     | to handle show/hide of back arrow on customodal |                  |
| clickHandler         | function | toggles the hide/show bool value                |                  |
| modalTitle           | string   | title of the modal                              | 'Locations'      |
| selectorStartingYear | int      | default year to show the calendar in            | 2020             |
| onSelectedChange     | function | returns the date selected by user               |                  |
