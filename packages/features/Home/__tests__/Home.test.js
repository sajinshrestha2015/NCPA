import React from 'react';
import renderer from 'react-test-renderer';
import { Home } from '../src/screens/Home';

describe('Home', () => {
    test.skip('renders correctly', () => {
        const tree = renderer.create(<Home />).toJSON();
        expect(tree).toMatchSnapshot();
      });
})
