import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

test("secont test care",()=>{
  render(<App/>);
  const expectoutput = screen.getByText(/sanket/i);
  expect(expectoutput).toBeInTheDocument();
})

test("this is test case number 3",()=>{
  render(<App/>);
  const getoutput = screen.getByText(/bhola/i);
  expect(getoutput).toBeInTheDocument();
})

test("this is test number 4",()=>{
  render(<App/>);
  const output = screen.getByText(/mom dad/i);
  expect(output).toBeInTheDocument();
})