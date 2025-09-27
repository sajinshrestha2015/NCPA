# CUSTOMCALENDAR

Implement custom input specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/customcalendar
```

## Usage

```
         <CustomCalendar
          onDayPress={(day) => __DEV__ && console.log(`Date pressed: ${day.dateString}`)}
          markedDates={getMarked()}

        />
```

### Props Information

| Prop name | Datatype | Description | Sample Data |
| --------- | -------- | ----------- | ----------- |

| onDayPress | function | handler to get date| () => function() |
| markedDates | function | handler to get marked dates | () => function() |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/8963a7a3-4805-429b-a90f-4d2ad7906b51/specs/
