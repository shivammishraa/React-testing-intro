import Counter from '../components/Counter';
const { render, screen } = require("@testing-library/react");
const { default: userEvent } = require("@testing-library/user-event");

test('renders heading and initial count', ()=>{
    render(<Counter/>);
    expect(screen.getByRole('heading', {name:/counter app/i})).toBeInTheDocument();
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
});

test('increment and decrement count', async()=>{
    render(<Counter/>);
    await userEvent.click(screen.getByText(/increment/i));
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();

    await userEvent.click(screen.getByText(/decrement/i));
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
});